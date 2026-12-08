import { useEffect, useSyncExternalStore } from 'react';

export interface ProjectField {
  code: string;
  label: string;
  value: string | number | null;
  kind?: string;
  display?: string;
}

export interface RoadmapEntry {
  id: string;
  parentId: string | null;
  kind: string;
  name: string;
  status: number;
  start: string | null;
  end: string | null;
  progress: number | null;
  order: number | null;
  note: string;
  details?: ProjectField[];
}

export interface ProjectMilestone {
  id: string;
  name: string;
  status: number;
  end: string | null;
  note: string;
}

export interface RegistryTask {
  id: string;
  code: string;
  name: string;
  status: number;
  stage: string;
  priority: number;
  assignee: string;
  start: string | null;
  end: string | null;
  updatedAt: string | null;
  finishedAt?: string | null;
  roadmapId: string | null;
  note: string;
  fields: ProjectField[];
  details?: ProjectField[];
  parentId?: string | null;
}

export interface RegistryIssue {
  id: string;
  code: string;
  name: string;
  status: number;
  priority: number;
  end: string | null;
  assignee: string;
  note: string;
  resolution: string;
  category?: string;
  taskIds?: string[];
  updatedAt?: string | null;
  finishedAt?: string | null;
  details?: ProjectField[];
  directives?: { id: string; note: string; date: string; end: string | null; author: string; assignee: string }[];
}

export interface ProjectCheckin {
  id: string;
  label: string;
  progress: number | null;
  note: string;
  date: string | null;
  author: string;
  updatedAt?: string;
  details?: ProjectField[];
}

export interface ProjectDocument {
  id: string;
  name: string;
  kind: string;
  updatedAt: string | null;
  parentId?: string | null;
  storageId?: string;
  fileName?: string;
  text?: string;
  details?: ProjectField[];
}

export interface RegistryProject {
  id: string;
  code: string;
  name: string;
  description: string;
  status: number;
  priority: number;
  owners: string[];
  stage: string;
  start: string | null;
  end: string | null;
  updatedAt: string | null;
  health: string;
  coordinates?: [number, number] | null;
  stats: { done: number | null; total: number | null; overdue: number | null; openIssues: number | null };
  fields: ProjectField[];
  roadmap: RoadmapEntry[];
  milestones: ProjectMilestone[];
  outcomes: { id: string; name: string; done: boolean; end: string | null; note: string }[];
  boards: { id: string; name: string; tasks: RegistryTask[] }[];
  issueBoards: { id: string; name: string; issues: RegistryIssue[] }[];
  checkins: ProjectCheckin[];
  documents: ProjectDocument[];
  details?: ProjectField[];
  activity?: { id: string; title: string; date: string | null; author?: string }[];
}

interface ProjectSnapshot {
  version: 1;
  revision: number;
  importedAt: string;
  projects: RegistryProject[];
}

interface ProjectState {
  data: ProjectSnapshot | null;
  loading: boolean;
  error: string | null;
}

let state: ProjectState = { data: null, loading: true, error: null };
let pending: Promise<void> | null = null;
const subscribers = new Set<() => void>();

function updateState(next: ProjectState) {
  state = next;
  subscribers.forEach(listener => listener());
}

function subscribe(listener: () => void) {
  subscribers.add(listener);
  return () => { subscribers.delete(listener); };
}

function getState() {
  return state;
}

export function reloadProjectRegistry() {
  if (pending) return pending;
  updateState({ ...state, loading: true, error: null });
  pending = (async () => {
    try {
      const response = await fetch('/api/projects', { cache: 'no-store' });
      const snapshot = await response.json();
      if (!response.ok) throw new Error(snapshot.message || 'Không đọc được dữ liệu dự án.');
      if (snapshot.version !== 1 || !Array.isArray(snapshot.projects) || typeof snapshot.importedAt !== 'string') {
        throw new Error('Dữ liệu dự án không đúng định dạng.');
      }
      updateState({ data: (state.data?.revision ?? 0) > snapshot.revision ? state.data : snapshot, loading: false, error: null });
    } catch (error) {
      updateState({ ...state, loading: false, error: error instanceof SyntaxError
        ? 'Máy chủ hiện tại chưa cấp danh mục dự án.'
        : error instanceof Error ? error.message : 'Không đọc được dữ liệu dự án.' });
    } finally {
      pending = null;
    }
  })();
  return pending;
}

export type ProjectEditKind = 'project' | 'checkin' | 'task' | 'issue' | 'directive' | 'roadmap';

export async function saveProjectEdit(edit: {
  projectId: string; revision: number; kind: ProjectEditKind; entityId?: string; boardId?: string; actor?: string; values: Record<string, unknown>;
}) {
  const response = await fetch('/api/projects/changes', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(edit),
  });
  const snapshot = await response.json();
  if (!response.ok) {
    if (response.status === 409) void reloadProjectRegistry();
    throw new Error(snapshot.message || 'Không lưu được hồ sơ.');
  }
  updateState({ data: snapshot, loading: false, error: null });
}

export function useProjectRegistry() {
  const snapshot = useSyncExternalStore(subscribe, getState);
  useEffect(() => {
    if (!state.data && !state.error) void reloadProjectRegistry();
  }, []);
  return snapshot;
}

const dateFormat = new Intl.DateTimeFormat('vi-VN', {
  timeZone: 'Asia/Ho_Chi_Minh', day: '2-digit', month: '2-digit', year: 'numeric',
});
const timeFormat = new Intl.DateTimeFormat('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', dateStyle: 'short', timeStyle: 'short' });
const numberFormat = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 2 });

export const formatProjectDate = (value: string | null | undefined) => value ? dateFormat.format(new Date(value)) : '—';
export const formatProjectTime = (value: string) => timeFormat.format(new Date(value));
export const formatProjectNumber = (value: number | null | undefined) => value == null ? '—' : numberFormat.format(value);
export const normalizeProjectText = (value: string) => value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/đ/g, 'd');
export const projectDetailUrl = (id: string) => `/du-an/ho-so/${encodeURIComponent(id)}`;
export const projectDocumentUrl = (project: string, document: string) => `/api/projects/documents/${encodeURIComponent(project)}/${encodeURIComponent(document)}`;

export function projectField(project: RegistryProject, label: string) {
  return project.fields.find(field => normalizeProjectText(field.label) === normalizeProjectText(label))?.value ?? null;
}

export function projectLocations(project: RegistryProject) {
  const value = projectField(project, 'Địa bàn (xã, phường)');
  return typeof value === 'string' ? value.replace(/^Các xã, phường:\s*/i, '').split(/[,;\n]/).map(label => label.trim()).filter(Boolean) : [];
}

export function fundingGroup(project: RegistryProject) {
  const source = projectField(project, 'Nguồn vốn');
  if (typeof source !== 'string' || !source) return 'UNKNOWN';
  const label = normalizeProjectText(source);
  if (/ngoai ngan sach|ngoai nsnn|doanh nghiep|xa hoi hoa|\bfdi\b/.test(label)) return 'NGOAI_NSNN';
  if (/ngan sach|\bnsnn\b/.test(label)) return 'NSNN';
  return 'UNKNOWN';
}

export const projectStatus: Record<number, string> = { 0: 'Mở', 1: 'Đang thực hiện', 10: 'Hoàn thành', '-10': 'Tạm dừng' };
export const taskStatus: Record<number, string> = { 0: 'Chưa bắt đầu', 1: 'Đang thực hiện', 10: 'Hoàn thành', '-10': 'Tạm dừng' };
export const projectPriority: Record<number, string> = { 0: 'Thấp', 1: 'Trung bình', 2: 'Cao', 3: 'Nghiêm trọng' };
export const issueStatus: Record<number, string> = { 0: 'Mở', 1: 'Đang xác minh', 5: 'Tạm giữ', 10: 'Đã giải quyết', '-10': 'Không xử lý' };
export const projectHealth: Record<string, { label: string; className: string }> = {
  on_track: { label: 'Đúng tiến độ', className: 'green' },
  at_risk: { label: 'Có rủi ro', className: 'amber' },
  off_track: { label: 'Lệch tiến độ', className: 'red' },
};

export function getProjectRegistryStats(projects: RegistryProject[]) {
  const investments = projects.map(project => projectField(project, 'Tổng mức đầu tư (tỷ đồng)'))
    .filter((amount): amount is number => typeof amount === 'number');
  const disbursements = projects.map(project => projectField(project, 'Giải ngân 2026: thực hiện (tỷ đồng)'))
    .filter((amount): amount is number => typeof amount === 'number');
  return {
    total: projects.length,
    inProgress: projects.filter(project => project.status === 1).length,
    atRisk: projects.filter(project => project.health === 'at_risk').length,
    offTrack: projects.filter(project => project.health === 'off_track').length,
    overdueTasks: projects.reduce((total, project) => total + (project.stats.overdue ?? 0), 0),
    openIssues: projects.reduce((total, project) => total + (project.stats.openIssues ?? 0), 0),
    knownInvestments: investments.length,
    totalInvestment: investments.length ? investments.reduce((sum, value) => sum + value, 0) : null,
    knownDisbursements: disbursements.length,
    totalDisbursed: disbursements.length ? disbursements.reduce((sum, value) => sum + value, 0) : null,
  };
}
