import { useState } from 'react';
import { Alert, Button, Empty, Input, Progress, Segmented, Select, Spin, Table } from 'antd';
import type { TableColumnsType } from 'antd';
import { ArrowUpRight, Download, GanttChartSquare, Map, Printer, RefreshCw, Search, SlidersHorizontal, TriangleAlert } from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  formatProjectDate, fundingGroup, getProjectRegistryStats, issueStatus,
  normalizeProjectText, projectDetailUrl, projectField, projectHealth, projectLocations, projectStatus,
  reloadProjectRegistry, useProjectRegistry,
} from '../../services/projectRegistry';
import type { RegistryProject } from '../../services/projectRegistry';
import { isProjectWebHost } from '../../services/projectBrowserStore';
import { ProjectBrowserImport } from './ProjectBrowserImport';
import { ProjectPortfolioMap } from './ProjectPortfolioMap';
import { ProjectPortfolioOverview } from './ProjectPortfolioOverview';
import './projectRegistry.css';

type Funding = 'ALL' | 'NSNN' | 'NGOAI_NSNN' | 'UNKNOWN';
const routes: Record<Funding, string> = {
  ALL: '/du-an/dashboard', NSNN: '/du-an/su-dung-nsnn', NGOAI_NSNN: '/du-an/ngoai-nsnn', UNKNOWN: '/du-an/chua-phan-loai',
};

export function HealthBadge({ health }: { health: string }) {
  const badge = projectHealth[health];
  return <span className={`sn-health ${badge?.className || ''}`}>{badge?.label ?? 'Chưa đánh giá'}</span>;
}

export function ProjectLoading() {
  return <div className="sn-loading"><Spin tip="Đang tải danh mục dự án" size="large"><div /></Spin></div>;
}

function downloadCsv(projects: RegistryProject[]) {
  const csvCell = (value: string | number | null) => {
    const raw = String(value ?? '');
    const sanitized = /^[\s]*[=+@-]|^[\t\r\n]/.test(raw) ? `'${raw}` : raw;
    return `"${sanitized.replace(/"/g, '""')}"`;
  };
  const rows = [
    ['Mã dự án', 'Tên dự án', 'Trạng thái', 'Đánh giá', 'Giai đoạn', 'Chủ đầu tư', 'Nguồn vốn', 'Tổng mức đầu tư (tỷ đồng)', 'Công việc hoàn thành', 'Tổng công việc', 'Việc quá hạn', 'Vướng mắc đang mở', 'Hạn chót', 'Đã cập nhật'],
    ...projects.map(project => [project.code, project.name, projectStatus[project.status], projectHealth[project.health]?.label, project.stage,
      projectField(project, 'Chủ đầu tư'), projectField(project, 'Nguồn vốn'), projectField(project, 'Tổng mức đầu tư (tỷ đồng)'),
      project.stats.done, project.stats.total, project.stats.overdue, project.stats.openIssues, formatProjectDate(project.end), formatProjectDate(project.updatedAt)]),
  ];
  const href = URL.createObjectURL(new Blob(['\uFEFF', rows.map(row => row.map(csvCell).join(',')).join('\r\n')], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = href;
  link.download = 'Du-an-trong-diem.csv';
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(href), 1000);
}

const columns: TableColumnsType<RegistryProject> = [
  { title: 'Dự án', key: 'project', width: 370, sorter: (a, b) => a.name.localeCompare(b.name, 'vi'), render: (_, project) =>
    <div className="sn-project-name"><span>{project.code || '—'}</span><Link to={projectDetailUrl(project.id)}>{project.name}</Link></div> },
  { title: 'Trạng thái', key: 'status', width: 145, render: (_, project) => <div className="sn-cell-stack"><HealthBadge health={project.health} /><span>{projectStatus[project.status] ?? '—'}</span></div> },
  { title: 'Giai đoạn', dataIndex: 'stage', width: 150, render: value => value || '—' },
  { title: 'Công việc', key: 'tasks', width: 126, render: (_, { stats }) => stats.total != null ? <div className="sn-cell-stack">
    <strong>{stats.done ?? '—'} / {stats.total}</strong>{stats.total > 0 && stats.done != null &&
      <Progress percent={Math.round(stats.done / stats.total * 100)} showInfo={false} size="small" />}
  </div> : '—' },
  { title: 'Quá hạn', dataIndex: ['stats', 'overdue'], width: 90, align: 'center', sorter: (a, b) => (a.stats.overdue ?? -1) - (b.stats.overdue ?? -1), render: value => <span className={value > 0 ? 'sn-warning-number' : ''}>{value ?? '—'}</span> },
  { title: 'Chủ dự án', dataIndex: 'owners', width: 165, render: (owners: string[]) => owners.join(', ') || '—' },
  { title: 'Hạn chót', dataIndex: 'end', width: 125, sorter: (a, b) => (a.end ?? '').localeCompare(b.end ?? ''), render: formatProjectDate },
  { title: 'Cập nhật', dataIndex: 'updatedAt', width: 110, sorter: (a, b) => (a.updatedAt ?? '').localeCompare(b.updatedAt ?? ''), render: formatProjectDate },
  { title: 'Thao tác', key: 'actions', width: 88, align: 'center', render: (_, project) => <div className="sn-row-actions">
    <Link title="Xem Gantt" aria-label={`Xem Gantt ${project.code || project.name}`} to={`${projectDetailUrl(project.id)}?phan=gantt`}><GanttChartSquare size={18} /></Link>
    <Link title="Mở hồ sơ" aria-label={`Mở hồ sơ ${project.code || project.name}`} to={projectDetailUrl(project.id)}><ArrowUpRight size={18} /></Link>
  </div> },
];

const emptyProjects: RegistryProject[] = [];

export function ProjectRegistryPage({ funding = 'ALL' }: { funding?: Funding }) {
  const { data, error, loading } = useProjectRegistry();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const pageMode = params.get('view') === 'map' ? 'map' : params.get('view') === 'delayed' ? 'delayed' : 'overview';
  const switchMode = (mode: string) => setParams(mode === 'overview' ? {} : { view: mode });
  const [search, setSearch] = useState('');
  const [health, setHealth] = useState('ALL');
  const [stage, setStage] = useState('ALL');
  const [year, setYear] = useState('ALL');
  const [quarter, setQuarter] = useState('ALL');
  const [agency, setAgency] = useState('ALL');
  const [location, setLocation] = useState('ALL');
  const [advanced, setAdvanced] = useState(false);
  const [view, setView] = useState<'table' | 'board'>('table');
  const all = data?.projects ?? emptyProjects;
  const projects = funding === 'ALL' ? all : all.filter(project => fundingGroup(project) === funding);
  const years = new Set<string>();
  for (const project of projects) {
    const first = Number(project.start?.slice(0, 4) || project.end?.slice(0, 4));
    const last = Number(project.end?.slice(0, 4) || project.start?.slice(0, 4));
    for (let value = first; value >= 1900 && value <= Math.min(last, first + 50); value++) years.add(String(value));
  }
  const agencies = [...new Set(projects.map(project => projectField(project, 'Chủ đầu tư')).filter((entry): entry is string => typeof entry === 'string' && !!entry))];
  const locations = [...new Set(projects.flatMap(projectLocations))];
  const stages = [...new Set(projects.map(project => project.stage).filter(Boolean))];
  const selectedStage = stages.includes(stage) ? stage : 'ALL';
  const term = normalizeProjectText(search.trim());
  const fromMonth = quarter === 'ALL' ? 0 : (Number(quarter) - 1) * 3;
  const from = Date.UTC(Number(year), fromMonth, 1) - 25_200_000;
  const to = Date.UTC(Number(year), fromMonth + (quarter === 'ALL' ? 12 : 3), 1) - 25_200_000;
  const visible = projects.filter(project => {
    const searchable = [project.name, project.code, ...project.owners, projectField(project, 'Chủ đầu tư'), projectField(project, 'Địa bàn (xã, phường)')].join(' ');
    return (!term || normalizeProjectText(searchable).includes(term))
      && (health === 'ALL' || (health === 'UNASSESSED' ? !projectHealth[project.health] : project.health === health))
      && (selectedStage === 'ALL' || project.stage === selectedStage)
      && (agency === 'ALL' || projectField(project, 'Chủ đầu tư') === agency)
      && (location === 'ALL' || projectLocations(project).includes(location))
      && (year === 'ALL' || (!!(project.start || project.end)
        && (!project.start || Date.parse(project.start) < to) && (!project.end || Date.parse(project.end) >= from)));
  });
  const boardGroups = [...new Set(visible.map(project => project.stage || 'Chưa có giai đoạn'))];
  const stats = getProjectRegistryStats(visible);
  const delayed = visible.filter(project => project.health === 'at_risk' || project.health === 'off_track' || (project.stats.openIssues ?? 0) > 0);
  const issues = visible.flatMap(project => project.issueBoards.flatMap(board => board.issues)
    .filter(issue => issue.status >= 0 && issue.status !== 10).map(issue => ({ ...issue, project })));
  const updatedAt = [data?.importedAt, ...all.map(project => project.updatedAt)].filter(Boolean).sort().pop();

  function reset() {
    setSearch(''); setHealth('ALL'); setStage('ALL'); setAgency('ALL'); setLocation('ALL'); setYear('ALL'); setQuarter('ALL');
    if (funding !== 'ALL') navigate(routes.ALL + (pageMode === 'overview' ? '' : `?view=${pageMode}`));
  }

  return <section className="sn-page">
    <header className="sn-page-header">
      <div><h1>Tổng quan các dự án trọng điểm tỉnh Hưng Yên</h1><p>{data && isProjectWebHost() ? 'Dữ liệu lưu trong trình duyệt này' : 'Giám sát tiến độ, vốn đầu tư và các vướng mắc cần xử lý'}</p></div>
      <div className="sn-actions">
        <Button type={pageMode === 'overview' ? 'primary' : 'default'} onClick={() => switchMode('overview')}>Tổng quan &amp; Báo cáo</Button>
        <Button type={pageMode === 'map' ? 'primary' : 'default'} icon={<Map size={15} />} onClick={() => switchMode('map')}>Bản đồ số ({stats.total})</Button>
        <Button danger type={pageMode === 'delayed' ? 'primary' : 'default'} icon={<TriangleAlert size={15} />} onClick={() => switchMode('delayed')}>Đôn đốc xử lý vướng mắc ({issues.length})</Button>
      </div>
    </header>

    {error && (!data && isProjectWebHost() ? <ProjectBrowserImport error={error} />
      : <Alert className="sn-status-message" type="warning" showIcon message={error} />)}
    {!data && loading && <ProjectLoading />}
    {data && <>
      <div className="sn-filters sn-portfolio-filters">
          <Select aria-label="Năm" value={year} onChange={value => { setYear(value); setQuarter('ALL'); }} options={[{ value: 'ALL', label: 'Mọi năm' }, ...[...years].sort().map(value => ({ value, label: `Năm ${value}` }))]} />
          <Select aria-label="Kỳ" value={quarter} disabled={year === 'ALL'} onChange={setQuarter} options={[{ value: 'ALL', label: 'Cả năm' }, ...[1, 2, 3, 4].map(value => ({ value: String(value), label: `Quý ${value}` }))]} />
          <Select aria-label="Địa bàn" value={location} onChange={setLocation} options={[{ value: 'ALL', label: 'Toàn tỉnh Hưng Yên' }, ...locations.map(value => ({ value, label: value }))]} />
          <Input className="sn-search" prefix={<Search size={16} />} aria-label="Tìm dự án" placeholder="Tìm tên, mã dự án, chủ đầu tư…" allowClear value={search} onChange={event => setSearch(event.target.value)} />
          <Select aria-label="Nguồn vốn" value={funding} onChange={value => { setStage('ALL'); setAgency('ALL'); setLocation('ALL'); setYear('ALL'); setQuarter('ALL'); navigate(routes[value] + (pageMode === 'overview' ? '' : `?view=${pageMode}`)); }} options={[
            { value: 'ALL', label: 'Mọi nguồn vốn' }, { value: 'NSNN', label: 'Vốn ngân sách' },
            { value: 'NGOAI_NSNN', label: 'Ngoài ngân sách' }, { value: 'UNKNOWN', label: 'Chưa phân loại nguồn vốn' },
          ]} />
          <Button icon={<SlidersHorizontal size={15} />} onClick={() => setAdvanced(!advanced)} aria-expanded={advanced}>Bộ lọc nâng cao</Button>
          <span className="sn-spacer" />
          <Button onClick={reset}>Xóa lọc</Button>
          <Button icon={<RefreshCw size={15} />} loading={loading} onClick={() => void reloadProjectRegistry()}>Làm mới</Button>
          <Button type="primary" icon={<Download size={15} />} onClick={() => downloadCsv(pageMode === 'delayed' ? delayed : visible)} disabled={!visible.length}>Xuất CSV</Button>
          <Button icon={<Printer size={15} />} onClick={() => window.print()}>In</Button>
          {advanced && <div className="sn-actions sn-advanced-filters">
            <Select aria-label="Chủ đầu tư" value={agency} onChange={setAgency} options={[{ value: 'ALL', label: 'Mọi chủ đầu tư' }, ...agencies.map(value => ({ value, label: value }))]} />
            <Select aria-label="Giai đoạn" value={selectedStage} onChange={setStage} options={[{ value: 'ALL', label: 'Mọi giai đoạn' }, ...stages.map(value => ({ value, label: value }))]} />
            <Select aria-label="Đánh giá tiến độ" value={health} onChange={setHealth} options={[{ value: 'ALL', label: 'Mọi đánh giá' },
              ...Object.entries(projectHealth).map(([value, entry]) => ({ value, label: entry.label })), { value: 'UNASSESSED', label: 'Chưa đánh giá' }]} />
          </div>}
      </div>
      {pageMode === 'overview' && updatedAt && <ProjectPortfolioOverview projects={visible} updatedAt={updatedAt} onIssues={() => switchMode('delayed')} onMap={() => switchMode('map')} />}
      {pageMode === 'map' && <ProjectPortfolioMap projects={visible} expanded />}
      {pageMode === 'delayed' && <div className="sn-panel">
        <div className="sn-panel-heading"><h2>Vướng mắc và vấn đề đang xử lý</h2></div>
        <Table rowKey="id" dataSource={issues} pagination={false} size="middle" scroll={{ x: 860 }} locale={{ emptyText: 'Chưa có vướng mắc đang xử lý' }} columns={[
          { title: 'Vướng mắc', dataIndex: 'name' },
          { title: 'Dự án', render: (_, row) => <Link to={`${projectDetailUrl(row.project.id)}?phan=vuong-mac`}>{row.project.name}</Link> },
          { title: 'Trạng thái', dataIndex: 'status', render: value => issueStatus[value] || '—' },
          { title: 'Người phụ trách', dataIndex: 'assignee', render: value => value || '—' },
          { title: 'Hạn xử lý', dataIndex: 'end', render: formatProjectDate },
          { title: 'Thao tác', render: (_, row) => <Link to={`${projectDetailUrl(row.project.id)}?phan=vuong-mac&chinh-sua=${encodeURIComponent(row.id)}`}>Xử lý</Link> },
        ]} />
      </div>}
      {pageMode !== 'map' && <div className="sn-panel sn-directory">
        <div className="sn-panel-heading">
          <div><h2>{pageMode === 'delayed' ? 'Dự án cần theo dõi và đôn đốc' : 'Danh mục dự án'}</h2><span>{pageMode === 'delayed' ? delayed.length : visible.length} / {projects.length} dự án</span></div>
          <div className="sn-actions"><Segmented<'table' | 'board'> aria-label="Dạng hiển thị dự án" value={view} onChange={setView} options={[{ label: 'Bảng', value: 'table' }, { label: 'Theo giai đoạn', value: 'board' }]} /></div>
        </div>
        {view === 'table' || pageMode === 'delayed' ? <Table rowKey="id" columns={columns} dataSource={pageMode === 'delayed' ? delayed : visible} size="middle" pagination={false} scroll={{ x: 1360 }}
          locale={{ emptyText: <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="Không có dự án phù hợp" /> }} /> :
          !visible.length ? <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="Không có dự án phù hợp" /> :
            <div className="sn-board">{boardGroups.map(group => {
              const items = visible.filter(project => (project.stage || 'Chưa có giai đoạn') === group);
              return <section className="sn-board-lane" key={group}>
                <h3>{group} <span>{items.length}</span></h3>
                {items.map(project => <article className="sn-board-card" key={project.id}>
                  <div className="sn-project-name"><span>{project.code}</span><Link to={projectDetailUrl(project.id)}>{project.name}</Link></div>
                  <HealthBadge health={project.health} />
                  <p>Hạn chót · {formatProjectDate(project.end)}</p>
                  <p>Việc quá hạn · {project.stats.overdue ?? '—'} · Vướng mắc · {project.stats.openIssues ?? '—'}</p>
                  <Link className="sn-text-link" to={`${projectDetailUrl(project.id)}?phan=gantt`}>Xem Gantt <ArrowUpRight size={14} /></Link>
                </article>)}
              </section>;
            })}</div>}
      </div>}
    </>}
  </section>;
}
