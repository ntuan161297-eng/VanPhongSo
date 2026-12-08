const randomUUID = () => globalThis.crypto.randomUUID();

const projectStates = new Set([0, 1, 10, -10]);
const issueStates = new Set([0, 1, 5, 10, -10]);
const ratings = new Set(['', 'on_track', 'at_risk', 'off_track']);
const taskStages = { 0: 'Chưa bắt đầu', 1: 'Đang thực hiện', 10: 'Hoàn thành', '-10': 'Tạm dừng' };

export class ProjectError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}

export function prepareRegistryEdit(data, input) {
  if (data.revision !== input.revision) throw new ProjectError('Hồ sơ đã thay đổi. Hãy tải lại dữ liệu rồi lưu lại.', 409);
  const project = data.projects.find(row => row.id === input.projectId);
  if (!project) throw new ProjectError('Không tìm thấy dự án.', 404);
  const edit = prepareProjectEdit(project, input);
  if (edit.kind === 'project' && edit.data.code && data.projects.some(row => row.id !== project.id && row.code.toLowerCase() === edit.data.code.toLowerCase())) {
    throw new ProjectError('Mã dự án đã được sử dụng.');
  }
  return { project, edit };
}

function string(value, label, required = false, limit = 50000) {
  if (typeof value !== 'string' || value.length > limit || (required && !value.trim())) {
    throw new ProjectError(`${label} không hợp lệ.`);
  }
  return value.trim();
}

function enumValue(value, allowed, label) {
  if (!allowed.has(value)) throw new ProjectError(`${label} không hợp lệ.`);
  return value;
}

function date(value) {
  if (value === null || value === '') return null;
  if (typeof value !== 'string' || !/^\d{4}-\d\d-\d\d(?:T|$)/.test(value) || !Number.isFinite(Date.parse(value))) {
    throw new ProjectError('Ngày không hợp lệ.');
  }
  const day = value.slice(0, 10);
  const midnight = new Date(`${day}T00:00:00Z`);
  if (!Number.isFinite(midnight.getTime()) || midnight.toISOString().slice(0, 10) !== day) throw new ProjectError('Ngày không hợp lệ.');
  return value.length === 10 ? `${value}T00:00:00+07:00` : value;
}

function dates(value) {
  const start = date(value.start);
  const end = date(value.end);
  if (start && end && Date.parse(start) > Date.parse(end)) throw new ProjectError('Hạn chót phải từ ngày bắt đầu trở đi.');
  return { start, end };
}

function percent(value) {
  if (value === null || value === '') return null;
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0 || value > 100) throw new ProjectError('Tiến độ phải từ 0 đến 100%.');
  return value;
}

function coordinates(value) {
  if (value === null) return null;
  if (!Array.isArray(value) || value.length !== 2 || !value.every(Number.isFinite) || Math.abs(value[0]) > 90 || Math.abs(value[1]) > 180) {
    throw new ProjectError('Tọa độ không hợp lệ.');
  }
  return value;
}

function fieldChanges(fields, values) {
  if (!values || Array.isArray(values) || typeof values !== 'object') throw new ProjectError('Các trường hồ sơ không hợp lệ.');
  const result = [];
  for (const field of fields) {
    if (!Object.hasOwn(values, field.code) || field.kind === 'formula') continue;
    const value = values[field.code];
    const numeric = typeof field.value === 'number' || /^(int|float|number)$/.test(field.kind ?? '');
    if (numeric && value != null && (typeof value !== 'number' || !Number.isFinite(value))) throw new ProjectError(`${field.label} phải là số.`);
    result.push({ code: field.code, value: value == null || numeric ? value : string(value, field.label) });
  }
  return result;
}

function entity(rows, id) {
  const result = rows.find(row => row.id === id);
  if (!result) throw new ProjectError('Mục cần cập nhật không còn trong hồ sơ.', 404);
  return result;
}

function priority(value) {
  return enumValue(value, new Set([0, 1, 2, 3]), 'Mức ưu tiên');
}

export function prepareProjectEdit(project, input, at = new Date().toISOString()) {
  const values = input.values;
  if (!values || typeof values !== 'object' || Array.isArray(values)) throw new ProjectError('Dữ liệu cập nhật không hợp lệ.');
  const edit = { id: randomUUID(), projectId: project.id, at, kind: input.kind, author: string(input.actor ?? '', 'Người cập nhật', false, 200) };
  switch (input.kind) {
    case 'project': {
      const owners = string(values.owners, 'Chủ dự án').split('\n').map(name => name.trim()).filter(Boolean);
      return { ...edit, label: 'Sửa hồ sơ dự án', data: {
        name: string(values.name, 'Tên dự án', true, 2000), code: string(values.code, 'Mã dự án', false, 120), description: string(values.description, 'Mô tả'),
        status: enumValue(values.status, projectStates, 'Trạng thái'), priority: priority(values.priority),
        stage: string(values.stage, 'Giai đoạn', false, 200), owners, ...dates(values),
        coordinates: coordinates(values.coordinates), fields: fieldChanges(project.fields, values.fields),
      } };
    }
    case 'checkin': {
      const previous = input.entityId ? entity(project.checkins, input.entityId) : null;
      return { ...edit, label: previous ? 'Sửa báo cáo tiến độ' : 'Cập nhật tiến độ', data: {
        id: previous?.id ?? randomUUID(), label: enumValue(values.label, ratings, 'Đánh giá tiến độ'),
        progress: percent(values.progress), note: string(values.note, 'Nội dung cập nhật', true),
        date: date(values.date) || previous?.date || at, author: string(values.author, 'Người cập nhật', false, 200), updatedAt: at,
      } };
    }
    case 'task': {
      const board = input.boardId ? entity(project.boards, input.boardId) : project.boards[0];
      const previous = input.entityId ? entity(board?.tasks ?? [], input.entityId) : null;
      const status = enumValue(values.status, projectStates, 'Trạng thái');
      const code = string(values.code, 'Mã công việc', false, 120);
      if (code && project.boards.flatMap(row => row.tasks).some(row => row.code === code && row.id !== previous?.id)) {
        throw new ProjectError('Mã công việc đã được sử dụng.');
      }
      const roadmapId = values.roadmapId ? entity(project.roadmap, values.roadmapId).id : null;
      return { ...edit, boardId: board?.id ?? randomUUID(), label: previous ? 'Sửa công việc' : 'Thêm công việc', data: {
        id: previous?.id ?? randomUUID(), code, name: string(values.name, 'Tên công việc', true, 2000), status,
        stage: previous?.status === status && previous?.stage ? previous.stage : taskStages[status], priority: priority(values.priority),
        assignee: string(values.assignee, 'Người phụ trách', false, 200), ...dates(values), updatedAt: at, roadmapId,
        finishedAt: status === 10 ? (previous?.status === 10 ? previous.finishedAt ?? null : at) : null,
        note: string(values.note, 'Nội dung công việc'), fields: fieldChanges(previous?.fields ?? [], values.fields),
      } };
    }
    case 'issue': {
      const board = input.boardId ? entity(project.issueBoards, input.boardId) : project.issueBoards[0];
      const previous = input.entityId ? entity(board?.issues ?? [], input.entityId) : null;
      const code = string(values.code, 'Mã vướng mắc', false, 120);
      if (code && project.issueBoards.flatMap(row => row.issues).some(row => row.code === code && row.id !== previous?.id)) {
        throw new ProjectError('Mã vướng mắc đã được sử dụng.');
      }
      const availableTasks = project.boards.flatMap(row => row.tasks);
      if (values.taskIds && !Array.isArray(values.taskIds)) throw new ProjectError('Công việc liên quan không hợp lệ.');
      const taskIds = (values.taskIds ?? []).map(id => previous?.taskIds?.includes(id) ? id : entity(availableTasks, id).id);
      const status = enumValue(values.status, issueStates, 'Trạng thái xử lý');
      return { ...edit, boardId: board?.id ?? randomUUID(), label: previous ? 'Cập nhật vướng mắc' : 'Ghi nhận vướng mắc', data: {
        id: previous?.id ?? randomUUID(), code, name: string(values.name, 'Tên vướng mắc', true, 2000),
        status, priority: priority(values.priority), end: date(values.end), finishedAt: status === 10 ? (previous?.status === 10 ? previous.finishedAt ?? null : at) : null,
        assignee: string(values.assignee, 'Người phụ trách', false, 200), note: string(values.note, 'Mô tả vướng mắc'),
        resolution: string(values.resolution, 'Kết quả xử lý'), category: string(values.category ?? '', 'Nhóm vướng mắc', false, 200),
        taskIds: [...new Set(taskIds)], updatedAt: at,
      } };
    }
    case 'directive': {
      const issue = entity(project.issueBoards.flatMap(board => board.issues), input.entityId);
      return { ...edit, entityId: issue.id, label: 'Đôn đốc xử lý vướng mắc', data: {
        id: randomUUID(), note: string(values.note, 'Nội dung đôn đốc', true), end: date(values.end), date: at,
        author: string(values.author, 'Người đôn đốc', false, 200), assignee: string(values.assignee, 'Người phụ trách', false, 200),
      } };
    }
    case 'roadmap': {
      const row = entity(project.roadmap, input.entityId);
      return { ...edit, entityId: row.id, label: 'Sửa tiến độ Gantt', data: {
        name: string(values.name, 'Tên hạng mục', true, 2000), status: enumValue(values.status, projectStates, 'Trạng thái'),
        ...dates(values), progress: percent(values.progress), note: string(values.note, 'Ghi chú'),
      } };
    }
    default: throw new ProjectError('Thao tác không hợp lệ.');
  }
}

function mergeFields(current, changes) {
  const values = new Map(changes.map(field => [field.code, field.value]));
  const merged = current.map(field => values.has(field.code) ? { ...field, value: values.get(field.code), display: undefined } : field);
  const ratios = [
    ['Tỷ lệ mặt bằng đã bàn giao (%)', 'GPMB bước 2: đã phê duyệt phương án, chi trả, bàn giao (ha)', 'Tổng diện tích thu hồi (ha)'],
    ['Tỷ lệ mặt bằng đã bàn giao (%)', 'Mặt bằng bàn giao: thực hiện (ha)', 'Tổng diện tích thu hồi (ha)'],
    ['Tỷ lệ chi trả BTHT (%)', 'Kinh phí BTHT đã chi trả (tỷ đồng)', 'Kinh phí BTHT theo phương án (tỷ đồng)'],
    ['Tỷ lệ giải ngân 2026 (%)', 'Giải ngân 2026: thực hiện (tỷ đồng)', 'Kế hoạch vốn 2026 (tỷ đồng)'],
    ['Tỷ lệ hoàn thành (%)', 'Khối lượng đã hoàn thành (ha hoặc ngôi)', 'Khối lượng kế hoạch (ha hoặc ngôi)'],
  ];
  for (const [ratio, numerator, denominator] of ratios) {
    const result = merged.find(field => field.label === ratio && field.kind === 'formula');
    const top = merged.find(field => field.label === numerator);
    const bottom = merged.find(field => field.label === denominator);
    if (!result || !top || !bottom || (!values.has(top.code) && !values.has(bottom.code))) continue;
    const oldTop = current.find(field => field.code === top.code)?.value;
    const oldBottom = current.find(field => field.code === bottom.code)?.value;
    if (typeof oldTop !== 'number' || typeof oldBottom !== 'number' || !oldBottom || typeof result.value !== 'number'
      || Math.abs(result.value - oldTop / oldBottom * 100) > 0.01) continue;
    const updated = typeof top.value === 'number' && typeof bottom.value === 'number' && bottom.value !== 0 ? top.value / bottom.value * 100 : null;
    merged[merged.indexOf(result)] = { ...result, value: updated, display: undefined };
  }
  return merged;
}

function upsert(rows, value) {
  const match = rows.findIndex(row => row.id === value.id);
  if (match < 0) rows.push(value);
  else rows[match] = { ...rows[match], ...value };
}

export function applyProjectEdit(project, edit) {
  const { data } = edit;
  switch (edit.kind) {
    case 'project': {
      const { fields, ...values } = data;
      Object.assign(project, values, { fields: mergeFields(project.fields, fields) });
      break;
    }
    case 'checkin': {
      upsert(project.checkins, data);
      const latest = [...project.checkins].sort((a, b) => Date.parse(b.date || 0) - Date.parse(a.date || 0) || (b.updatedAt ?? '').localeCompare(a.updatedAt ?? ''))[0];
      if (latest) project.health = latest.label;
      break;
    }
    case 'task': {
      let board = project.boards.find(row => row.id === edit.boardId);
      if (!board) {
        board = { id: edit.boardId, name: 'Việc chính', tasks: [] };
        project.boards.push(board);
      }
      const before = board.tasks.find(row => row.id === data.id);
      upsert(board.tasks, { ...data, fields: mergeFields(before?.fields ?? [], data.fields) });
      const tasks = project.boards.flatMap(row => row.tasks);
      project.stats = { ...project.stats, total: tasks.length, done: tasks.filter(task => task.status === 10).length,
        overdue: tasks.filter(task => task.status >= 0 && task.status !== 10 && task.end && Date.parse(task.end) < Date.now()).length };
      break;
    }
    case 'issue': {
      let board = project.issueBoards.find(row => row.id === edit.boardId);
      if (!board) {
        board = { id: edit.boardId, name: 'Vướng mắc', issues: [] };
        project.issueBoards.push(board);
      }
      upsert(board.issues, data);
      project.stats.openIssues = project.issueBoards.flatMap(row => row.issues).filter(issue => issue.status >= 0 && issue.status !== 10).length;
      break;
    }
    case 'directive': {
      const issue = project.issueBoards.flatMap(row => row.issues).find(row => row.id === edit.entityId);
      if (!issue) return;
      issue.directives = [...(issue.directives ?? []), data];
      if (data.assignee) issue.assignee = data.assignee;
      if (data.end) issue.end = data.end;
      issue.updatedAt = edit.at;
      break;
    }
    case 'roadmap': {
      const roadmap = project.roadmap.find(row => row.id === edit.entityId);
      if (!roadmap) return;
      Object.assign(roadmap, data);
      const milestone = project.milestones.find(row => row.id === edit.entityId);
      if (milestone) Object.assign(milestone, { name: data.name, status: data.status, end: data.end, note: data.note });
      break;
    }
  }
  project.updatedAt = edit.at;
  project.activity = [...(project.activity ?? []), { id: edit.id, title: edit.label, date: edit.at, author: edit.author }];
}
