import { createReadStream } from 'node:fs';
import { mkdir, open, readFile, rename, rm, stat, writeFile } from 'node:fs/promises';
import { setTimeout as delay } from 'node:timers/promises';
import { applyProjectEdit, prepareProjectEdit, ProjectError } from './project-edits.mjs';

const directory = new URL('../data/', import.meta.url);
const snapshotPath = new URL('projects.local.json', directory);
const changesPath = new URL('project-changes.local.json', directory);
const lockPath = new URL('project-changes.lock', directory);
const jsonHeaders = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };
const paths = /^\/api\/projects(?:\/changes|\/documents\/([\w-]+)\/([\w-]+))?$/;

async function readJson(file, fallback) {
  try {
    return JSON.parse(await readFile(file, 'utf8'));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    return fallback;
  }
}

async function loadRegistry() {
  const original = await readJson(snapshotPath, null);
  if (!original) throw new ProjectError('Chưa có dữ liệu dự án trên máy này.', 404);
  const edits = await readJson(changesPath, []);
  const projects = new Map(original.projects.map(project => [project.id, project]));
  for (const edit of edits) {
    const project = projects.get(edit.projectId);
    if (project) applyProjectEdit(project, edit);
  }
  return { edits, data: { version: original.version, revision: edits.length, importedAt: original.importedAt, projects: [...projects.values()] } };
}

async function requestData(request) {
  let size = 0;
  const chunks = [];
  for await (const chunk of request) {
    size += chunk.length;
    if (size > 1024 * 1024) throw new ProjectError('Nội dung cập nhật quá lớn.', 413);
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw new ProjectError('Nội dung cập nhật không đúng định dạng.');
  }
}

async function saveEdit(input) {
  if (!input || typeof input !== 'object') throw new ProjectError('Dữ liệu cập nhật không hợp lệ.');
  await mkdir(directory, { recursive: true });
  let lock;
  for (let attempt = 0; attempt < 40; attempt++) {
    try {
      lock = await open(lockPath, 'wx');
      break;
    } catch (error) {
      if (error.code !== 'EEXIST') throw error;
      await delay(75);
    }
  }
  if (!lock) throw new ProjectError('Dữ liệu đang được cập nhật. Hãy thử lại.', 409);
  const staged = new URL(`project-changes.local.json.${process.pid}.tmp`, directory);
  try {
    const { edits, data } = await loadRegistry();
    if (data.revision !== input.revision) throw new ProjectError('Hồ sơ đã thay đổi. Hãy tải lại dữ liệu rồi lưu lại.', 409);
    const project = data.projects.find(row => row.id === input.projectId);
    if (!project) throw new ProjectError('Không tìm thấy dự án.', 404);
    const edit = prepareProjectEdit(project, input);
    if (edit.kind === 'project' && edit.data.code && data.projects.some(row => row.id !== project.id && row.code.toLowerCase() === edit.data.code.toLowerCase())) {
      throw new ProjectError('Mã dự án đã được sử dụng.');
    }
    applyProjectEdit(project, edit);
    await writeFile(staged, JSON.stringify([...edits, edit]), 'utf8');
    await rename(staged, changesPath);
    return { ...data, revision: data.revision + 1 };
  } finally {
    await rm(staged, { force: true }).catch(() => {});
    await lock.close();
    await rm(lockPath, { force: true });
  }
}

function sendJson(response, status, body) {
  response.writeHead(status, jsonHeaders).end(JSON.stringify(body));
}

async function respond(request, response, path, matches) {
  if (path === '/api/projects' && request.method === 'GET') {
    const { data } = await loadRegistry();
    return sendJson(response, 200, data);
  }
  if (path === '/api/projects/changes' && request.method === 'POST') {
    const origin = request.headers.origin;
    if (origin && URL.parse(origin)?.host !== request.headers.host) throw new ProjectError('Yêu cầu lưu hồ sơ không cùng ứng dụng.', 403);
    if (!request.headers['content-type']?.startsWith('application/json')) throw new ProjectError('Nội dung cập nhật không đúng định dạng.', 415);
    return sendJson(response, 200, await saveEdit(await requestData(request)));
  }
  if (matches[1] && request.method === 'GET') {
    const { data } = await loadRegistry();
    const document = data.projects.find(row => row.id === matches[1])?.documents.find(row => row.id === matches[2]);
    if (!document?.storageId || !/^\w[\w-]{1,150}$/.test(document.storageId)) throw new ProjectError('Chưa có tệp đính kèm.', 404);
    const file = new URL(`project-documents/${document.storageId}`, directory);
    const info = await stat(file).catch(error => {
      if (error.code === 'ENOENT') throw new ProjectError('Không tìm thấy tệp đính kèm.', 404);
      throw error;
    });
    const name = encodeURIComponent(document.fileName || document.name || 'Tai-lieu').replace(/['()]/g, character => `%${character.charCodeAt(0).toString(16)}`);
    response.writeHead(200, { 'Content-Type': 'application/octet-stream', 'X-Content-Type-Options': 'nosniff',
      'Content-Disposition': `attachment; filename*=UTF-8''${name}`, 'Content-Length': info.size, 'Cache-Control': 'no-store' });
    createReadStream(file).on('error', () => response.destroy()).pipe(response);
    return;
  }
  response.writeHead(405, { ...jsonHeaders, Allow: path.endsWith('/changes') ? 'POST' : 'GET' }).end();
}

export function serveProjects(request, response) {
  const path = request.url?.split('?')[0];
  const matches = paths.exec(path ?? '');
  if (!matches) return false;
  const local = ['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(request.socket.remoteAddress);
  const localHost = /^(localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/i.test(request.headers.host ?? '');
  if (!local || !localHost) sendJson(response, 403, { message: 'Danh mục dự án chỉ khả dụng trên máy đang chạy ứng dụng.' });
  else void respond(request, response, path, matches).catch(error => {
    sendJson(response, error.status ?? 500, { message: error.status ? error.message : 'Không thể đọc hoặc lưu hồ sơ dự án.' });
  });
  return true;
}
