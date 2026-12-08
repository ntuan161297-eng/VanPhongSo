import { Collapse, Table, Tag } from 'antd';
import type { TableColumnsType } from 'antd';
import { formatProjectDate, formatProjectNumber, formatProjectTime, projectPriority, projectStatus, taskStatus } from '../../services/projectRegistry';
import type { ProjectField } from '../../services/projectRegistry';

type SnapshotRow = ReturnType<typeof readRows>[number];

function object(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {};
}

function number(value: unknown) {
  return typeof value === 'number' && Number.isFinite(value) ? value : undefined;
}

function timestamp(value: unknown) {
  const seconds = number(value);
  if (seconds == null || seconds <= 0) return undefined;
  const date = new Date(seconds * 1000);
  return Number.isFinite(date.getTime()) ? date.toISOString() : undefined;
}

function readSnapshot(value: ProjectField['value']) {
  if (typeof value !== 'string') return {};
  try {
    return object(JSON.parse(value));
  } catch {
    return {};
  }
}

function readRows(value: unknown) {
  if (!Array.isArray(value)) return [];
  return value.map(object).flatMap((row, index) => typeof row.name === 'string' && row.name.trim() ? [{
    key: `${typeof row.id === 'string' ? row.id : 'row'}-${index}`,
    name: row.name, status: number(row.status), start: timestamp(row.started_at), end: timestamp(row.ended_at), target: timestamp(row.target_at),
  }] : []);
}

function count(value: unknown) {
  const valid = number(value);
  return valid == null ? undefined : formatProjectNumber(valid);
}

function ratio(part: unknown, total: unknown) {
  const countDone = count(part);
  if (countDone == null) return undefined;
  const countTotal = count(total);
  return countTotal == null ? countDone : `${countDone}/${countTotal}`;
}

const milestoneStatus = { ...taskStatus, 0: 'Chưa đạt', 10: 'Đã đạt' };

function statusColumn(labels: Record<number, string>): TableColumnsType<SnapshotRow>[number] {
  return {
    title: 'Trạng thái', dataIndex: 'status', width: 140,
    render: (status: number | undefined) => <Tag color={status === 10 ? 'green' : status === 1 ? 'blue' : undefined}>
      {status == null ? '—' : labels[status] ?? 'Chưa xác định'}
    </Tag>,
  };
}

const roadmapColumns: TableColumnsType<SnapshotRow> = [
  { title: 'Hạng mục', dataIndex: 'name' }, statusColumn(taskStatus),
  { title: 'Bắt đầu', dataIndex: 'start', width: 115, render: formatProjectDate },
  { title: 'Kết thúc', dataIndex: 'end', width: 115, render: formatProjectDate },
];

const milestoneColumns: TableColumnsType<SnapshotRow> = [
  { title: 'Tên cột mốc', dataIndex: 'name' }, statusColumn(milestoneStatus),
  { title: 'Hạn dự kiến', dataIndex: 'target', width: 115, render: formatProjectDate },
];

export function ProjectReportSnapshot({ value }: { value: ProjectField['value'] }) {
  const snapshot = readSnapshot(value);
  const tasks = object(snapshot.tasks);
  const project = object(snapshot.project);
  const outcomes = object(snapshot.outcomes);
  const milestones = object(snapshot.milestones);

  const capturedAt = timestamp(snapshot.at);
  const deadline = timestamp(project.deadline);
  const completion = count(tasks.completion);
  const missed = count(milestones.missed);
  const status = number(project.status);
  const priority = number(project.priority);
  const metrics = [
    { label: 'Công việc hoàn thành', value: ratio(tasks.done, tasks.total), note: completion == null ? undefined : `${completion}% số công việc` },
    { label: 'Đang thực hiện', value: count(tasks.active) },
    { label: 'Công việc quá hạn', value: count(tasks.overdue), attention: (number(tasks.overdue) ?? 0) > 0 },
    { label: 'Cột mốc đã đạt', value: ratio(milestones.hit, milestones.total), note: missed == null ? undefined : `${missed} cột mốc quá hạn` },
    { label: 'Kết quả đã đạt', value: ratio(outcomes.done, outcomes.total) },
  ].filter(item => item.value != null);
  const projectDetails = [
    { label: 'Trạng thái dự án', value: status == null ? undefined : projectStatus[status] },
    { label: 'Hạn dự án', value: deadline && formatProjectDate(deadline) },
    { label: 'Mức ưu tiên', value: priority == null ? undefined : projectPriority[priority] },
  ].filter(item => item.value != null);

  const roadmap = readRows(object(snapshot.roadmap).items);
  const milestoneRows = readRows(milestones.items);
  const tables = [
    { key: 'roadmap', label: `Lộ trình (${roadmap.length})`, rows: roadmap, columns: roadmapColumns, width: 560 },
    { key: 'milestones', label: `Cột mốc (${milestoneRows.length})`, rows: milestoneRows, columns: milestoneColumns, width: 445 },
  ].filter(table => table.rows.length).map(table => ({ key: table.key, label: table.label,
    children: <Table rowKey="key" dataSource={table.rows} columns={table.columns} size="small" pagination={false} scroll={{ x: table.width }} />,
  }));

  return <section className="sn-report-snapshot">
    <div className="sn-section-heading sn-report-snapshot-heading">
      <h4>Số liệu tại thời điểm báo cáo</h4>
      {capturedAt && <span className="sn-meta">Ghi nhận {formatProjectTime(capturedAt)}</span>}
    </div>
    {metrics.length > 0 && <dl className="sn-report-metrics">{metrics.map(item => <div key={item.label}>
      <dt>{item.label}</dt>
      <dd className={item.attention ? 'sn-report-metric-attention' : undefined}>{item.value}{item.note && <small>{item.note}</small>}</dd>
    </div>)}</dl>}
    {projectDetails.length > 0 && <dl className="sn-report-project-meta">{projectDetails.map(item => <div key={item.label}>
      <dt>{item.label}</dt><dd>{item.value}</dd>
    </div>)}</dl>}
    {tables.length > 0 && <Collapse size="small" items={tables} />}
    {!metrics.length && !projectDetails.length && !tables.length && <p className="sn-meta">Chưa đọc được số liệu của kỳ báo cáo này.</p>}
  </section>;
}
