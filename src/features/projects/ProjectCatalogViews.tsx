import { Empty, Table } from 'antd';
import type { TableColumnsType } from 'antd';
import { ArrowUpRight, CalendarDays, GanttChartSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatProjectDate, projectDetailUrl, projectPriority, projectStatus } from '../../services/projectRegistry';
import type { RegistryProject } from '../../services/projectRegistry';
import { HealthBadge } from './ProjectRegistryIndicators';

export type ProjectCatalogView = 'the' | 'danh-sach' | 'bang-bieu' | 'giai-doan';

function ProjectTitle({ project }: { project: RegistryProject }) {
  return <div className="sn-project-name">
    {project.code && <span>{project.code}</span>}
    <Link to={projectDetailUrl(project.id)}>{project.name}</Link>
  </div>;
}

function TaskMeter({ stats }: { stats: RegistryProject['stats'] }) {
  const { total, done, overdue } = stats;
  if (!total || done == null) return <span className="sn-meta">{total === 0 ? 'Chưa có công việc' : 'Chưa có số liệu'}</span>;
  const completed = Math.min(total, Math.max(0, done));
  const late = Math.min(total - completed, Math.max(0, overdue ?? 0));
  const remaining = total - completed - late;
  const label = `${completed}/${total} hoàn thành`;

  return <div className="sn-project-meter" aria-label={`${label}${overdue == null ? '' : `, ${late} quá hạn`}`}>
    <div className="sn-project-meter-label"><strong>{label}</strong>{late > 0 && <span>{late} quá hạn</span>}</div>
    <div className="sn-project-meter-track" aria-hidden="true">
      {completed > 0 && <i className="done" style={{ flexGrow: completed }} />}
      {remaining > 0 && <i className="remaining" style={{ flexGrow: remaining }} />}
      {late > 0 && <i className="late" style={{ flexGrow: late }} />}
    </div>
  </div>;
}

const projectActions = (project: RegistryProject) => <div className="sn-row-actions">
  <Link title="Xem Gantt" aria-label={`Xem Gantt ${project.code || project.name}`} to={`${projectDetailUrl(project.id)}?phan=gantt`}><GanttChartSquare size={18} /></Link>
  <Link title="Mở hồ sơ" aria-label={`Mở hồ sơ ${project.code || project.name}`} to={projectDetailUrl(project.id)}><ArrowUpRight size={18} /></Link>
</div>;

const columns: TableColumnsType<RegistryProject> = [
  { title: 'Dự án', key: 'project', width: 330, sorter: (a, b) => a.name.localeCompare(b.name, 'vi'), render: (_, project) => <ProjectTitle project={project} /> },
  { title: 'Tiến độ công việc', key: 'tasks', width: 184, render: (_, { stats }) => <TaskMeter stats={stats} />,
    sorter: (a, b) => (a.stats.overdue ?? -1) - (b.stats.overdue ?? -1),
    showSorterTooltip: { title: 'Sắp xếp theo số công việc quá hạn' } },
  { title: 'Trạng thái', key: 'status', width: 145, render: (_, project) => <div className="sn-cell-stack"><HealthBadge health={project.health} /><span>{projectStatus[project.status] ?? '—'}</span></div> },
  { title: 'Giai đoạn', dataIndex: 'stage', width: 145, render: value => value || '—' },
  { title: 'Ưu tiên', dataIndex: 'priority', width: 110, sorter: (a, b) => a.priority - b.priority,
    render: value => <span className={value === 3 ? 'sn-warning-number' : undefined}>{projectPriority[value] ?? '—'}</span> },
  { title: 'Chủ dự án', dataIndex: 'owners', width: 154, render: (owners: string[]) => owners.join(', ') || '—' },
  { title: 'Hạn chót', dataIndex: 'end', width: 114, sorter: (a, b) => (a.end ?? '').localeCompare(b.end ?? ''), render: formatProjectDate },
  { title: 'Cập nhật', dataIndex: 'updatedAt', width: 106, sorter: (a, b) => (a.updatedAt ?? '').localeCompare(b.updatedAt ?? ''), render: formatProjectDate },
  { title: 'Thao tác', key: 'actions', width: 86, align: 'center', render: (_, project) => projectActions(project) },
];

function ProjectCard({ project, board = false }: { project: RegistryProject; board?: boolean }) {
  return <article className={board ? 'sn-board-card sn-catalog-card' : 'sn-catalog-card'}>
    <div className="sn-catalog-card-head"><HealthBadge health={project.health} />
      {projectPriority[project.priority] && <span className={project.priority === 3 ? 'sn-warning-number' : 'sn-meta'}>{projectPriority[project.priority]}</span>}
    </div>
    <ProjectTitle project={project} />
    {!board && project.stage && <span className="sn-meta">{project.stage}</span>}
    <TaskMeter stats={project.stats} />
    <dl className="sn-catalog-card-meta">
      <div><dt>Chủ dự án</dt><dd>{project.owners.join(', ') || '—'}</dd></div>
      <div><dt>Hạn chót</dt><dd>{formatProjectDate(project.end)}</dd></div>
    </dl>
    <div className="sn-catalog-card-footer"><span className="sn-meta">{project.stats.openIssues ?? '—'} vướng mắc đang mở</span>
      <Link className="sn-text-link" to={`${projectDetailUrl(project.id)}?phan=gantt`}>Xem Gantt <ArrowUpRight size={14} /></Link>
    </div>
  </article>;
}

export function ProjectCatalogViews({ projects, view }: { projects: RegistryProject[]; view: ProjectCatalogView }) {
  const empty = <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="Không có dự án phù hợp" />;
  if (view === 'bang-bieu') return <Table rowKey="id" columns={columns} dataSource={projects} size="middle" pagination={false} scroll={{ x: 1375 }} locale={{ emptyText: empty }} />;
  if (!projects.length) return empty;

  if (view === 'the') return <div className="sn-catalog-cards">{projects.map(project => <ProjectCard key={project.id} project={project} />)}</div>;
  if (view === 'danh-sach') return <ul className="sn-catalog-list">{projects.map(project => <li key={project.id}>
    <ProjectTitle project={project} />
    <div className="sn-cell-stack"><HealthBadge health={project.health} />{project.stage && <span>{project.stage}</span>}</div>
    <TaskMeter stats={project.stats} />
    <span className="sn-catalog-deadline"><CalendarDays size={15} aria-hidden="true" />{formatProjectDate(project.end)}</span>
    {projectActions(project)}
  </li>)}</ul>;

  const groups = new Map<string, RegistryProject[]>();
  for (const project of projects) {
    const stage = project.stage || 'Chưa có giai đoạn';
    const group = groups.get(stage) ?? [];
    group.push(project);
    groups.set(stage, group);
  }
  return <div className="sn-board">{[...groups].map(([stage, group]) => <section className="sn-board-lane" key={stage}>
    <h3>{stage} <span>{group.length}</span></h3>
    {group.map(project => <ProjectCard key={project.id} project={project} board />)}
  </section>)}</div>;
}
