import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

const output = fileURLToPath(new URL('../data/projects.local.json', import.meta.url));
const attachments = new URL('../data/project-documents/', import.meta.url);
const port = Number(process.argv[2]);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('Usage: node scripts/import-projects.mjs <local Edge DevTools port> [catalog URL]');
}
const settings = new URL('../data/project-import.local.json', import.meta.url);
const catalogUrl = process.argv[3] || JSON.parse(await readFile(settings, 'utf8').catch(error => {
  if (error.code === 'ENOENT') throw new Error('Set catalogUrl in data/project-import.local.json or pass the catalog URL as the second argument.');
  throw error;
})).catalogUrl;
const catalogLocation = URL.parse(catalogUrl ?? '');
if (catalogLocation?.protocol !== 'https:' || !/^\/service\/[\w-]+$/.test(catalogLocation.pathname) || catalogLocation.username || catalogLocation.password || catalogLocation.search || catalogLocation.hash) {
  throw new Error('Use an HTTPS catalog URL with the /service/<id> path.');
}
const { origin, href: serviceUrl } = catalogLocation;

const devTools = `http://127.0.0.1:${port}`;
const tabs = await fetch(`${devTools}/json/list`, { signal: AbortSignal.timeout(5000) })
  .then(response => response.json());
const signedInTab = tabs.some(target => target.type === 'page' && URL.parse(target.url)?.origin === origin);
if (!signedInTab) throw new Error('Open the signed-in reference catalog in the dedicated Edge window first.');
const tab = await fetch(`${devTools}/json/new?about:blank`, { method: 'PUT', signal: AbortSignal.timeout(15000) })
  .then(response => {
    if (!response.ok) throw new Error('The dedicated Edge window could not open a tab for the import.');
    return response.json();
  });

const socket = new WebSocket(tab.webSocketDebuggerUrl);
let nextId = 0;
const pending = new Map();
let responses = new Map();
const endpoints = [
  '/api/project/list', '/api/page/project-detail', '/api/outcome/list', '/api/page/project-milestones',
  '/api/roadmap/list', '/api/page/project-items', '/api/project-checkin/list', '/api/project-issue/list',
  '/api/project-doc/list',
  '/api/activity/by-project',
  '/api/project-item/info',
];
const documentPreviewOrigin = 'https://view.officeapps.live.com';

socket.addEventListener('message', async event => {
  const { id, result, error, method, params } = JSON.parse(event.data);
  if (id) {
    const finish = pending.get(id);
    if (finish) finish(error, result);
  }
  if (method !== 'Fetch.requestPaused') return;
  const requestUrl = new URL(params.request.url);
  if (requestUrl.origin === documentPreviewOrigin) {
    await command('Fetch.failRequest', { requestId: params.requestId, errorReason: 'BlockedByClient' }).catch(() => {});
    return;
  }
  const bucket = responses;
  const path = requestUrl.pathname;
  const status = params.responseStatusCode;
  let data = null;
  try {
    if (status === 200) {
      const payload = await command('Fetch.getResponseBody', { requestId: params.requestId });
      data = JSON.parse(payload.base64Encoded ? Buffer.from(payload.body, 'base64').toString('utf8') : payload.body);
    }
  } catch (error) {
    console.warn(`Could not read ${path}: ${error.message}`);
  } finally {
    const list = bucket.get(path) ?? [];
    list.push({ status, data });
    bucket.set(path, list);
    await command('Fetch.continueRequest', { requestId: params.requestId }).catch(() => {});
  }
});

function command(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = ++nextId;
    const timer = setTimeout(() => {
      pending.delete(id);
      reject(new Error(`${method} timed out`));
    }, 12000);
    pending.set(id, (error, result) => {
      clearTimeout(timer);
      pending.delete(id);
      if (error) reject(new Error(error.message));
      else resolve(result);
    });
    socket.send(JSON.stringify({ id, method, params }));
  });
}

async function evaluate(fn, ...args) {
  const response = await command('Runtime.evaluate', {
    expression: `(${fn.toString()})(...${JSON.stringify(args)})`, returnByValue: true, awaitPromise: true,
  });
  if (response.exceptionDetails) throw new Error(response.exceptionDetails.text);
  return response.result.value;
}

async function read(path, accept = () => true, after = 0) {
  const deadline = Date.now() + 20000;
  let statuses = [];
  while (Date.now() < deadline) {
    const entries = (responses.get(path) ?? []).slice(after);
    statuses = entries.map(response => response.status);
    for (const response of [...entries].reverse()) {
      if (response.status === 200 && response.data && accept(response.data)) return response.data;
    }
    await delay(180);
  }
  throw new Error(`No matching response for ${path} (${statuses.join(', ') || 'no response'}).`);
}

async function click(labels, selector = 'button, a, [role=tab]') {
  const deadline = Date.now() + 9000;
  while (Date.now() < deadline) {
    const clicked = await evaluate((options, query) => {
      const control = [...document.querySelectorAll(query)].find(element => element.getClientRects().length
        && [element.innerText, element.title, element.getAttribute('aria-label')].some(label => options.includes(label?.trim())));
      if (!control) return false;
      control.click();
      return true;
    }, labels, selector).catch(() => false);
    if (clicked) return;
    await delay(180);
  }
  throw new Error(`Control unavailable: ${labels[0]}`);
}

async function openPage(url) {
  const current = await evaluate(() => ({ url: location.href, age: performance.timeOrigin })).catch(() => null);
  responses = new Map();
  if (current?.url === url) await command('Page.reload', { ignoreCache: true });
  else await command('Page.navigate', { url });
  const deadline = Date.now() + 14000;
  while (Date.now() < deadline) {
    const ready = await evaluate((expected, previousAge) => (location.href === expected || (expected.endsWith('/documents') && location.href.startsWith(`${expected}/d/`))) && performance.timeOrigin !== previousAge,
      url, current?.age ?? null).catch(() => false);
    if (ready) return;
    await delay(200);
  }
  throw new Error('Navigation did not finish. Check the signed-in Edge window.');
}

async function readPage(url, path, accept) {
  try {
    await openPage(url);
    return await read(path, accept);
  } catch (error) {
    console.warn(`${error.message} Reloading the source page once.`);
    await delay(1000);
    await openPage(url);
    return read(path, accept);
  }
}

function number(value) {
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

function date(value) {
  if (typeof value === 'number' && Number.isFinite(value) && value > 0) return new Date(value * 1000).toISOString();
  if (typeof value === 'string' && /^\d{4}-\d\d-\d\d/.test(value) && Number.isFinite(Date.parse(value))) return value;
  return null;
}

function fields(source, stripMarkup) {
  return (source ?? []).filter(field => field?.name).map(field => ({
    code: field.code || field.id, label: field.name,
    kind: field.type || '',
    value: typeof field.value === 'number' ? number(field.value) : typeof field.value === 'string' || field.display != null
      ? asValue(field.display ?? field.value, stripMarkup) : asValue(field.value, stripMarkup),
  }));
}

function asValue(value, stripMarkup = value => value) {
  if (typeof value === 'number') return number(value);
  if (typeof value === 'string') return stripMarkup(value);
  if (typeof value === 'boolean') return value ? 'Có' : 'Không';
  if (Array.isArray(value) && value.length) return value.map(item => asValue(item, stripMarkup)).filter(item => item != null).join(', ');
  if (value && typeof value === 'object' && Object.keys(value).length) {
    return JSON.stringify(value, (key, entry) => /token|password|secret|authorization|^(user_)?acl$/i.test(key) ? undefined : entry);
  }
  return null;
}

const extra = (values, stripMarkup) => Object.entries(values).map(([label, value]) => ({ code: label, label, value: asValue(value, stripMarkup) }))
  .filter(field => field.value !== '' && field.value != null);

const displayDate = value => {
  const iso = date(value);
  if (!iso) return null;
  return new Intl.DateTimeFormat('vi-VN', { dateStyle: 'short', timeStyle: 'short', timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date(iso));
};

function availableUrl(file) {
  if (!file || typeof file !== 'object') return null;
  for (const key of ['url', 'download_url', 'signed_url', 'public_url', 'src']) {
    if (typeof file[key] !== 'string') continue;
    const url = URL.parse(file[key]);
    if (url?.origin === 'https://storage.googleapis.com' && url.pathname.startsWith('/hera-private/project/')) return url;
  }
  return null;
}

async function storeAttachment(url) {
  const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error(`Document download returned HTTP ${response.status}.`);
  const content = Buffer.from(await response.arrayBuffer());
  if (!content.length) throw new Error('Document download returned an empty file.');
  const id = createHash('sha256').update(content).digest('hex');
  await mkdir(attachments, { recursive: true });
  await writeFile(new URL(id, attachments), content, { flag: 'wx' }).catch(error => { if (error.code !== 'EEXIST') throw error; });
  return id;
}

async function importDocuments(docs, url, plain) {
  const entries = [];
  for (const doc of docs) {
    const kind = doc.type || doc.metatype || '';
    const file = doc.file || doc.files?.[0] || doc.data?.file || doc.config?.file;
    const name = doc.title || doc.name || doc.filename || '';
    let storageId;
    if (kind === 'file') {
      const direct = availableUrl(file) ?? availableUrl(doc) ?? availableUrl(doc.data);
      if (direct) storageId = await storeAttachment(direct);
      else {
        await openPage(`${url}/documents/d/${encodeURIComponent(doc.id)}`);
        const findLink = () => evaluate(() => [...document.querySelectorAll('a[href]')].map(node => node.href).find(href => {
          const u = URL.parse(href); return u?.origin === 'https://storage.googleapis.com' && u.pathname.startsWith('/hera-private/project/');
        }));
        let link = await findLink();
        if (!link) {
          await click(['Xem trước', 'Preview']);
          for (let attempt = 0; !link && attempt < 24; attempt++) {
            await delay(250);
            link = await findLink();
          }
        }
        if (link) storageId = await storeAttachment(link);
        else throw new Error(`No downloadable file exposed for document ${doc.id}.`);
      }
    }
    entries.push({ id: doc.id, name, kind, parentId: doc.parent_id || null, storageId,
      fileName: name || file?.name || doc.filename || '', updatedAt: date(doc.updated_at), text: plain(doc.content),
      details: extra({ 'Ngày tạo': displayDate(doc.created_at), 'Dung lượng (byte)': file?.size ?? doc.size, 'Định dạng': file?.mime_type || doc.mime_type }, plain),
    });
  }
  return entries;
}

const healthFromCard = new Map([
  ['Đúng tiến độ', 'on_track'], ['On track', 'on_track'],
  ['Có rủi ro', 'at_risk'], ['At risk', 'at_risk'],
  ['Lệch tiến độ', 'off_track'], ['Off track', 'off_track'],
].map(([label, value]) => [label.toLowerCase(), value]));

async function importActivity() {
  const path = '/api/activity/by-project';
  let page = await read(path);
  const activities = new Map(page.activities.map(row => [row.id, row]));
  while (page.hasMore) {
    const pageCount = responses.get(path).length;
    await click(['Tải thêm 10', 'Load 10 more'], 'button.ov2-feed-more');
    page = await read(path, result => Array.isArray(result.activities), pageCount);
    if (!page.activities.some(row => !activities.has(row.id))) break;
    page.activities.forEach(row => activities.set(row.id, row));
  }
  return [...activities.values()];
}

function completeTaskFields(definitions, values, plain) {
  const current = new Map((values ?? []).map(field => [field.code, field]));
  const combined = (definitions ?? []).map(field => {
    const stored = current.get(field.code);
    current.delete(field.code);
    return stored ? { ...field, ...stored } : { ...field, value: field.type === 'formula' && field.name === 'Tỷ lệ hoàn thành (%)' ? 0 : null };
  });
  return fields([...combined, ...current.values()], plain);
}

async function collectProject(project, metadata, users) {
  const url = `${origin}/project/${encodeURIComponent(project.id)}`;
  const detail = await readPage(url, '/api/page/project-detail', data => data.project?.id === project.id);
  const [{ outcomes }, { milestones }, { checkins }] = await Promise.all([
    read('/api/outcome/list'), read('/api/page/project-milestones'), read('/api/project-checkin/list'),
  ]);
  const activity = await importActivity();
  const { items: roadmap } = await readPage(`${url}/roadmap`, '/api/roadmap/list');
  const { docs } = await readPage(`${url}/documents`, '/api/project-doc/list');

  const taskBoards = [];
  const issueBoards = [];
  for (const board of detail.boards ?? []) {
    if (!board.name) continue;
    const boardUrl = `${url}/board/${encodeURIComponent(board.id)}`;
    const isIssueBoard = /issue/i.test(board.metatype || '') || /^(Vướng mắc|Issues|Vấn đề)$/i.test(board.name);
    if (isIssueBoard) {
      const payload = await readPage(boardUrl, '/api/project-issue/list', data => data.board?.id === board.id);
      issueBoards.push({ board, items: payload.issues });
    } else {
      const payload = await readPage(boardUrl, '/api/page/project-items', data => data.boardId === board.id);
      taskBoards.push({ board, items: payload.items, stages: payload.serviceConfig?.stages ?? [],
        definitions: payload.serviceConfig?.item_fields ?? [], groups: payload.groups ?? [] });
    }
  }
  for (const row of taskBoards.flatMap(board => board.items)) {
    const assignee = Number(row.assignee_id);
    if (!assignee || users.has(assignee)) continue;
    await readPage(`${url}/item/${encodeURIComponent(row.id)}`, '/api/project-item/info', data => data.item?.id === row.id);
    for (let attempt = 0; !users.has(assignee) && attempt < 12; attempt++) {
      const name = await evaluate(() => {
        const lines = document.body.innerText.split('\n').map(value => value.trim()).filter(Boolean);
        const index = lines.findIndex(line => /^(Người phụ trách|Assignee)$/i.test(line));
        const next = lines.slice(index + 1, index + 3);
        return index >= 0 ? next.find(line => line.includes(' ') && !/^(Thời gian|Schedule|Unassigned|Chưa giao|Mức ưu tiên)$/i.test(line)) : null;
      });
      if (name) users.set(assignee, name);
      else await delay(180);
    }
  }

  const raw = detail.project;
  const rawStrings = [raw.content, ...docs.map(row => row.content), ...checkins.map(row => row.content), ...outcomes.map(row => row.content),
    ...milestones.map(row => row.content), ...roadmap.map(row => row.content),
    ...taskBoards.flatMap(({ items }) => items.map(row => row.content)),
    ...issueBoards.flatMap(({ items }) => items.flatMap(row => [row.description, row.resolution]))];
  const unique = [...new Set(rawStrings.filter(value => typeof value === 'string'))];
  const converted = await evaluate(values => values.map(value => {
    const doc = new DOMParser().parseFromString(value, 'text/html');
    doc.querySelectorAll('script,style,template,iframe').forEach(node => node.remove());
    doc.querySelectorAll('br').forEach(node => node.replaceWith('\n'));
    doc.querySelectorAll('p,div,li,h1,h2,h3,tr').forEach(node => node.append('\n'));
    return doc.body.textContent.replace(/\n{3,}/g, '\n\n').trim();
  }), unique);
  const textMap = new Map(unique.map((value, index) => [value, converted[index]]));
  const plain = value => typeof value === 'string' ? (textMap.get(value) ?? value).trim() : '';
  const people = (raw.owners ?? []).map((owner, index) => users.get(Number(owner)) || metadata.owners[index]).filter(Boolean);
  const owner = (id) => id ? (users.get(Number(id)) || `#${id}`) : '';
  const stats = raw.data?.stats ?? {};
  const coordinates = raw.coordinates ?? raw.data?.coordinates;
  const documents = await importDocuments(docs, url, plain);
  return {
    id: raw.id, code: raw.prefix, name: raw.name, description: plain(raw.content),
    status: raw.status, priority: raw.priority, owners: people, stage: metadata.stage,
    start: date(raw.start_date), end: date(raw.deadline), updatedAt: date(raw.updated_at),
    coordinates: Array.isArray(coordinates) && coordinates.length === 2 && coordinates.every(Number.isFinite) ? coordinates : null,
    health: healthFromCard.get(metadata.health.toLowerCase()) || (project.checkin_label || '').trim().toLowerCase().replaceAll(' ', '_'),
    stats: { done: number(stats.done), total: number(stats.total), overdue: number(stats.overdue), openIssues: number(project.open_issues) },
    fields: fields(raw.cfields, plain),
    details: extra({ 'Ngày tạo hồ sơ': displayDate(raw.created_at), 'Khách hàng/đơn vị liên quan': raw.client_header?.name,
      'Người tạo hồ sơ': owner(raw.creator_id), 'Người theo dõi': raw.followers?.map(owner) }, plain),
    roadmap: roadmap.map(row => ({
      id: row.id, parentId: row.parent_id || null, kind: row.kind || 'phase', name: row.name,
      status: row.status, start: date(row.start_date || row.started_at), end: date(row.end_date || row.ended_at),
      progress: number(row.progress), order: number(row.order), note: plain(row.content),
      details: extra({ 'Phụ trách': typeof row.owner === 'string' ? row.owner : owner(row.owner_id),
        'Kế hoạch': row.planning, 'Sản phẩm đầu ra': row.deliverables, 'Phương thức tính tiến độ': row.progress_mode }, plain),
    })),
    milestones: milestones.map(row => ({ id: row.id, name: row.name, status: row.status, end: date(row.ended_at), note: plain(row.content) })),
    outcomes: outcomes.map(row => ({ id: row.id, name: row.name, done: Boolean(row.done), end: date(row.ended_at), note: plain(row.content) })),
    boards: taskBoards.map(({ board, items, stages, definitions, groups }) => ({ id: board.id, name: board.name,
      tasks: items.map(row => ({ id: row.id, name: row.name, code: row.counter == null ? '' : `${board.prefix ? `${board.prefix}-` : ''}${String(row.counter).padStart(3, '0')}`,
        status: row.status, stage: stages.find(stage => stage.id === row.stage_id)?.name || '', priority: row.priority,
        assignee: owner(row.assignee_id ?? row.owner_id), start: date(row.start_date), end: date(row.deadline),
        updatedAt: date(row.updated_at), finishedAt: date(row.finished_at), roadmapId: row.roadmap_id, parentId: row.parent_id,
        note: plain(row.content), fields: completeTaskFields(definitions, row.cfields, plain),
        details: extra({ 'Ngày tạo': displayDate(row.created_at),
          'Mã đầy đủ': [raw.prefix, board.prefix, row.counter].filter(Boolean).join('-'),
          'Nhóm công việc': groups.find(group => group.id === row.group_id)?.name,
          'Chủ trì': owner(row.owner_id), 'Người tạo': owner(row.creator_id), 'Người theo dõi': row.followers?.map(owner),
          'Khối lượng công việc': row.workload, 'Chi phí': row.cost, 'Trọng số': row.weight, 'Điểm': row.score,
          'Số bình luận': row.comment_count, 'Số tệp đính kèm': row.file_count, 'Giờ đã ghi nhận': row.logged_hours, 'Công việc liên quan': row.relations }, plain),
      })),
    })),
    issueBoards: issueBoards.map(({ board, items }) => ({ id: board.id, name: board.name,
      issues: items.map(row => ({ id: row.id, code: row.counter == null ? '' : `${board.prefix || 'ISS'}-${String(row.counter).padStart(3, '0')}`,
        name: row.title, status: row.status, priority: row.severity, end: date(row.deadline),
        assignee: owner(row.assignee_id ?? row.owner_id), note: plain(row.description), resolution: plain(row.resolution), updatedAt: date(row.updated_at),
        category: asValue(row.category, plain) || '', taskIds: row.task_ids ?? [], finishedAt: date(row.finished_at),
        details: extra({ 'Ngày tạo': displayDate(row.created_at),
          'Người tạo': owner(row.creator_id), 'Người theo dõi': row.followers?.map(owner) }, plain),
      })),
    })),
    checkins: checkins.map(row => ({ id: row.id, label: row.label, progress: number(row.progress),
      note: plain(row.content), date: date(row.created_at), author: row.user_header?.name || owner(row.user_id), updatedAt: date(row.updated_at),
      details: extra({ 'Số liệu tại thời điểm báo cáo': row.snapshots }, plain),
    })),
    documents,
    activity: activity.map(row => ({ id: row.id, title: plain(row.message || row.action || row.name), date: date(row.created_at), author: owner(row.user_id) })),
  };
}

try {
  await new Promise((resolve, reject) => {
    socket.addEventListener('open', resolve, { once: true });
    socket.addEventListener('error', reject, { once: true });
  });
  await command('Fetch.enable', { patterns: [
    ...endpoints.map(path => ({ urlPattern: `${origin}${path}`, requestStage: 'Response' })),
    { urlPattern: `${documentPreviewOrigin}/*`, requestStage: 'Request' },
  ] });
  const catalog = await readPage(serviceUrl, '/api/project/list', data => Array.isArray(data.projects));
  if (catalog.has_more || catalog.projects.length !== catalog.total) {
    throw new Error('The project list is paginated. Import stopped to avoid replacing the workspace with a partial list.');
  }
  await click(['Cards', 'Thẻ'], 'button.silent-tab');
  await delay(300);
  const cards = await evaluate(() => Object.fromEntries([...document.querySelectorAll('.pjc-card')].map(card => [
    card.querySelector('code')?.innerText, {
      owners: [...card.querySelectorAll('.pjc-foot [title]')].map(node => node.title).filter(Boolean),
      health: card.querySelector('.pjc-health')?.innerText.trim() || '',
    },
  ])));
  await click(['Table', 'Bảng biểu'], 'button.silent-tab');
  await delay(400);
  const stages = await evaluate(() => Object.fromEntries([...document.querySelectorAll('.project-view-row')].map(row => [
    row.querySelector('.project-name-truncate')?.innerText, row.querySelector('.project-view-chip')?.innerText,
  ])));
  await click(['Cards', 'Thẻ'], 'button.silent-tab');

  const users = new Map();
  for (const project of catalog.projects) {
    const ownerNames = cards[project.prefix]?.owners ?? [];
    if (ownerNames.length === project.owners?.length) {
      project.owners.forEach((id, index) => users.set(Number(id), ownerNames[index]));
    }
  }
  const projects = [];
  for (const project of catalog.projects) {
    console.log(`Reading ${project.prefix || project.id}…`);
    const stage = stages[project.name];
    const imported = await collectProject(project, {
      stage: stage && stage !== '—' ? stage : '', owners: cards[project.prefix]?.owners ?? [], health: cards[project.prefix]?.health ?? '',
    }, users);
    projects.push(imported);
    console.log(`${imported.code || '—'}: ${imported.roadmap.length} timeline entries, ${imported.boards.reduce((count, board) => count + board.tasks.length, 0)} tasks`);
  }

  await mkdir(dirname(output), { recursive: true });
  const temporary = `${output}.${process.pid}.tmp`;
  try {
    await writeFile(temporary, JSON.stringify({ version: 1, importedAt: new Date().toISOString(), projects }), { encoding: 'utf8', flag: 'wx' });
    await rename(temporary, output);
  } finally {
    await rm(temporary, { force: true });
  }
  console.log(`Imported ${projects.length} projects.`);
} finally {
  await command('Fetch.disable').catch(() => {});
  socket.close();
  await fetch(`${devTools}/json/close/${tab.id}`, { signal: AbortSignal.timeout(5000) }).catch(() => {});
}
