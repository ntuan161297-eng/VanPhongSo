import { useState } from 'react';
import { Alert, Button, Collapse, Empty, Input, Modal, Progress, Select, Table, Tabs, Tag, message } from 'antd';
import type { TableColumnsType } from 'antd';
import { ArrowLeft, CalendarDays, Download, Pencil, Plus, Search, Send } from 'lucide-react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  downloadPublishedProjectDocument, formatProjectDate, formatProjectNumber, formatProjectTime, issueStatus, normalizeProjectText, projectDocumentUrl, projectPriority,
  projectStatus, taskStatus, useProjectRegistry,
} from '../../services/projectRegistry';
import type { ProjectField, RegistryIssue, RegistryProject, RegistryTask } from '../../services/projectRegistry';
import { isProjectWebHost } from '../../services/projectBrowserStore';
import { HealthBadge, ProjectLoading } from './ProjectRegistryPage';
import { ProjectGantt } from './ProjectGantt';
import { ProjectEditDialog } from './ProjectEditDialog';
import type { ProjectEditor } from './ProjectEditDialog';
import { ProjectReportSnapshot } from './ProjectReportSnapshot';

const issuePriority: Record<number, string> = { 0: 'Thấp', 1: 'Trung bình', 2: 'Cao', 3: 'Nghiêm trọng' };
const fieldNumber = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 14 });
const isReportSnapshot = (field: ProjectField) => field.code === 'Số liệu tại thời điểm báo cáo' || field.label === 'Số liệu tại thời điểm báo cáo';

function FieldList({ fields }: { fields: ProjectField[] }) {
  return <dl className="sn-fields">{fields.map((field, index) => <div key={`${field.code}-${index}`}>
    <dt>{field.label}</dt><dd>{typeof field.value === 'number' ? fieldNumber.format(field.value) : field.value || '—'}</dd>
  </div>)}</dl>;
}

function projectFieldSection(field: ProjectField) {
  const label = normalizeProjectText(field.label);
  if (/giai ngan|ke hoach von|tong muc dau tu|nguon von/.test(label)) return 'Vốn và giải ngân';
  if (/gpmb|mat bang|thu hoi|kiem dem|boi thuong|\bbtht\b|mo ma|so ho|di doi|tai dinh cu/.test(label)) return 'Giải phóng mặt bằng';
  if (/thi cong|khoi luong|nghiem thu/.test(label)) return 'Thi công và nghiệm thu';
  return 'Thông tin dự án';
}

function ProjectOverview({ project }: { project: RegistryProject }) {
  const sections = new Map<string, ProjectField[]>();
  project.fields.forEach(field => {
    const key = projectFieldSection(field);
    sections.set(key, [...(sections.get(key) ?? []), field]);
  });
  if (project.details?.length) sections.set('Thông tin bổ sung', project.details);
  const latest = [...project.checkins].sort((a, b) => (b.date || '').localeCompare(a.date || ''))[0];
  const { stats } = project;
  const progress = stats.total && stats.done != null ? Math.round(stats.done / stats.total * 100) : null;
  return <>
    <div className="sn-overview-grid">
      <section className="sn-info-card"><h3>Hoàn thành công việc</h3><strong>{progress == null ? '—' : `${progress}%`}</strong>
        {progress != null && <Progress percent={progress} showInfo={false} />}
        <p>{stats.done ?? '—'} / {stats.total ?? '—'} công việc · {stats.overdue ?? '—'} quá hạn</p></section>
      <section className="sn-info-card"><h3>Lịch dự án</h3><strong>{formatProjectDate(project.end)}</strong><p>Bắt đầu {formatProjectDate(project.start)}</p></section>
      <section className="sn-info-card"><h3>Vướng mắc đang mở</h3><strong>{stats.openIssues ?? '—'}</strong><p>{project.owners.length ? `Chủ dự án · ${project.owners.join(', ')}` : 'Chưa có thông tin chủ dự án'}</p></section>
    </div>
    {project.description && <section className="sn-detail-section"><h3>Mô tả</h3><p className="sn-multiline">{project.description}</p></section>}
    {latest && <section className="sn-detail-section sn-checkin"><div className="sn-section-heading"><h3>Đánh giá tiến độ gần nhất</h3><HealthBadge health={latest.label} /></div>
      <p className="sn-meta">{formatProjectDate(latest.date)}{latest.progress != null && ` · ${formatProjectNumber(latest.progress)}% theo báo cáo`}</p>
      <p className="sn-multiline">{latest.note}</p></section>}
    {sections.size > 0 && <Collapse className="sn-field-groups" defaultActiveKey={[...sections.keys()]} items={[...sections].map(([label, fields]) => ({ key: label, label, children: <FieldList fields={fields} /> }))} />}
    {(project.outcomes.length > 0 || project.milestones.length > 0) && <div className="sn-overview-lists">
      <section className="sn-detail-section"><h3>Kết quả mong đợi</h3>
        {project.outcomes.length ? <ul className="sn-timed-list">{project.outcomes.map(outcome => <li key={outcome.id}>
          <span><strong>{outcome.name}</strong><small>{outcome.done ? 'Đã hoàn thành' : 'Chưa hoàn thành'}</small></span><span>{formatProjectDate(outcome.end)}</span>
        </li>)}</ul> : <p className="sn-meta">Chưa có kết quả mong đợi</p>}
      </section>
      <section className="sn-detail-section"><h3>Cột mốc</h3>
        {project.milestones.length ? <ul className="sn-timed-list">{[...project.milestones].sort((a, b) => (a.end ?? '9999').localeCompare(b.end ?? '9999')).map(milestone => <li key={milestone.id}>
          <span><strong>{milestone.name}</strong>{milestone.note && <small>{milestone.note}</small>}</span><span>{formatProjectDate(milestone.end)}</span>
        </li>)}</ul> : <p className="sn-meta">Chưa có cột mốc</p>}
      </section>
    </div>}
  </>;
}

function TaskList({ project, boards, empty, onEdit }: { project: RegistryProject; boards: RegistryProject['boards']; empty: string; onEdit: (editor: ProjectEditor) => void }) {
  const [boardId, setBoardId] = useState('ALL');
  const [term, setTerm] = useState('');
  const [status, setStatus] = useState<number | 'ALL'>('ALL');
  const [task, setTask] = useState<RegistryTask>();
  const selectedBoards = boardId === 'ALL' ? boards : boards.filter(board => board.id === boardId);
  const tasks = selectedBoards.flatMap(board => board.tasks).filter(item => {
    const needle = normalizeProjectText(term.trim());
    return (status === 'ALL' || status === item.status) && normalizeProjectText(`${item.name} ${item.code} ${item.assignee}`).includes(needle);
  });
  const columns: TableColumnsType<RegistryTask> = [
    { title: 'Công việc', key: 'name', width: 325, render: (_, item) => <div className="sn-project-name"><span>{item.code || '—'}</span>
      <button type="button" className="sn-link-button" onClick={() => setTask(item)}>{item.name}</button></div> },
    { title: 'Trạng thái', key: 'status', width: 142, render: (_, item) => <Tag color={item.status === 10 ? 'green' : item.status === 1 ? 'blue' : 'default'}>{item.stage || taskStatus[item.status] || '—'}</Tag> },
    { title: 'Phụ trách', dataIndex: 'assignee', width: 155, render: value => value || '—' },
    { title: 'Ưu tiên', dataIndex: 'priority', width: 94, render: value => projectPriority[value] ?? '—' },
    { title: 'Bắt đầu', dataIndex: 'start', width: 110, render: formatProjectDate },
    { title: 'Hạn chót', dataIndex: 'end', width: 110, render: formatProjectDate, sorter: (a, b) => (a.end || '').localeCompare(b.end || '') },
    { title: 'Cập nhật', dataIndex: 'updatedAt', width: 110, render: formatProjectDate },
    { title: 'Thao tác', key: 'actions', width: 95, render: (_, item) => <Button size="small" icon={<Pencil size={13} />} onClick={() => onEdit({ kind: 'task', item, boardId: boards.find(board => board.tasks.some(row => row.id === item.id))?.id })}>Sửa</Button> },
  ];
  return <>
    <div className="sn-filters sn-section-filters">
      <Input className="sn-search" prefix={<Search size={16} />} aria-label="Tìm công việc" placeholder="Tìm theo tên, mã, người phụ trách…" allowClear value={term} onChange={event => setTerm(event.target.value)} />
      {boards.length > 1 && <Select aria-label="Bảng công việc" value={boardId} onChange={setBoardId}
        options={[{ value: 'ALL', label: 'Mọi bảng' }, ...boards.map(board => ({ value: board.id, label: board.name }))]} />}
      <Select aria-label="Trạng thái công việc" value={status} onChange={setStatus} options={[{ value: 'ALL', label: 'Mọi trạng thái' },
        ...Object.entries(taskStatus).map(([value, label]) => ({ value: Number(value), label }))]} />
      <span className="sn-spacer" />
      <Button type="primary" icon={<Plus size={16} />} onClick={() => onEdit({ kind: 'task', boardId: selectedBoards[0]?.id })}>Thêm công việc</Button>
    </div>
    <Table rowKey="id" size="middle" dataSource={tasks} columns={columns} scroll={{ x: 1046 }}
      pagination={tasks.length > 12 ? { pageSize: 12, showSizeChanger: false } : false} locale={{ emptyText: empty }} />
    <Modal open={Boolean(task)} onCancel={() => setTask(undefined)} title={task?.name} width={760}
      footer={task ? <Button type="primary" icon={<Pencil size={15} />} onClick={() => {
        setTask(undefined);
        onEdit({ kind: 'task', item: task, boardId: boards.find(board => board.tasks.some(row => row.id === task.id))?.id });
      }}>Sửa công việc</Button> : null}>
      {task && <><dl className="sn-fields sn-task-properties">
        <div><dt>Mã công việc</dt><dd>{task.code || '—'}</dd></div><div><dt>Trạng thái</dt><dd>{task.stage || taskStatus[task.status] || '—'}</dd></div>
        <div><dt>Phụ trách</dt><dd>{task.assignee || '—'}</dd></div><div><dt>Hạn chót</dt><dd>{formatProjectDate(task.end)}</dd></div>
        {task.finishedAt && <div><dt>Thời điểm hoàn thành</dt><dd>{formatProjectTime(task.finishedAt)}</dd></div>}
      </dl>{task.note && <p className="sn-multiline">{task.note}</p>}<FieldList fields={[...task.fields, ...(task.details ?? [])]} />
        {task.parentId && <p>Công việc cha · {project.boards.flatMap(board => board.tasks).find(row => row.id === task.parentId)?.name || task.parentId}</p>}
      </>}
    </Modal>
  </>;
}

function IssueList({ project, onEdit }: { project: RegistryProject; onEdit: (editor: ProjectEditor) => void }) {
  const [status, setStatus] = useState<number | 'ALL'>('ALL');
  const [issue, setIssue] = useState<RegistryIssue>();
  const issues = project.issueBoards.flatMap(board => board.issues);
  const editIssue = (item: RegistryIssue) => onEdit({ kind: 'issue', item, boardId: project.issueBoards.find(board => board.issues.some(row => row.id === item.id))?.id });
  const columns: TableColumnsType<RegistryIssue> = [
    { title: 'Vướng mắc', key: 'name', width: 360, render: (_, item) => <div className="sn-project-name"><span>{item.code || '—'}</span>
      <button type="button" className="sn-link-button" onClick={() => setIssue(item)}>{item.name}</button></div> },
    { title: 'Trạng thái', dataIndex: 'status', width: 130, render: value => <Tag color={value === 10 ? 'green' : 'default'}>{issueStatus[value] ?? `Mã ${value}`}</Tag> },
    { title: 'Mức độ', dataIndex: 'priority', width: 110, render: value => issuePriority[value] ?? '—' },
    { title: 'Phụ trách', dataIndex: 'assignee', width: 145, render: value => value || '—' },
    { title: 'Hạn xử lý', dataIndex: 'end', width: 125, render: formatProjectDate },
    { title: 'Thao tác', key: 'edit', width: 172, render: (_, item) => <div className="sn-actions">
      <Button size="small" onClick={() => editIssue(item)}>Cập nhật</Button>
      <Button size="small" onClick={() => onEdit({ kind: 'directive', item })}>Đôn đốc</Button>
    </div> },
  ];
  return <>
    <div className="sn-filters sn-section-filters">
      <Select aria-label="Trạng thái vướng mắc" value={status} onChange={setStatus} options={[{ value: 'ALL', label: 'Mọi trạng thái' },
        ...[...new Set(issues.map(item => item.status))].map(value => ({ value, label: issueStatus[value] ?? `Mã ${value}` }))]} />
      <span className="sn-spacer" /><Button type="primary" icon={<Plus size={16} />} onClick={() => onEdit({ kind: 'issue' })}>Ghi nhận vướng mắc, vấn đề</Button>
    </div>
    <Table rowKey="id" size="middle" columns={columns} scroll={{ x: 870 }} pagination={false}
      dataSource={issues.filter(item => status === 'ALL' || status === item.status)} locale={{ emptyText: 'Không có vướng mắc phù hợp' }} />
    <Modal open={Boolean(issue)} onCancel={() => setIssue(undefined)} title={issue?.name} footer={issue ? <Button type="primary" onClick={() => { setIssue(undefined); editIssue(issue); }}>Cập nhật vướng mắc</Button> : null}>
      {issue && <><p className="sn-meta">{issue.code} · {issueStatus[issue.status] ?? '—'} · Hạn xử lý {formatProjectDate(issue.end)}</p>
        <p className="sn-multiline">{issue.note || 'Chưa có mô tả'}</p>{issue.resolution && <div><h3>Kết quả xử lý</h3><p className="sn-multiline">{issue.resolution}</p></div>}
        <FieldList fields={issue.details ?? []} />
        {issue.finishedAt && <p>Ngày xử lý xong · {formatProjectTime(issue.finishedAt)}</p>}
        {issue.category && <p>Nhóm vướng mắc · {issue.category}</p>}
        {!!issue.taskIds?.length && <ul>{issue.taskIds.map(id => <li key={id}>{project.boards.flatMap(board => board.tasks).find(task => task.id === id)?.name || id}</li>)}</ul>}
        {!!issue.directives?.length && <div className="sn-directives"><h3>Lịch sử đôn đốc</h3>{issue.directives.map(entry => <section key={entry.id}>
          <p className="sn-meta">{formatProjectDate(entry.date)}{entry.author && ` · ${entry.author}`}{entry.end && ` · Hạn ${formatProjectDate(entry.end)}`}</p>
          <p className="sn-multiline">{entry.note}</p></section>)}</div>}
      </>}
    </Modal>
  </>;
}

export function ProjectRegistryDetail() {
  const { projectId } = useParams();
  const [query, setQuery] = useSearchParams();
  const { data, error, loading } = useProjectRegistry();
  const [editor, setEditor] = useState<ProjectEditor | null>(null);
  const project = data?.projects.find(item => item.id === projectId);
  const back = <Link className="sn-back" to="/du-an/dashboard"><ArrowLeft size={16} /> Danh mục dự án</Link>;
  if (!project) return <section className="sn-page">{back}{!data && loading ? <ProjectLoading /> :
    <Alert className="sn-status-message" type="warning" showIcon message={error || 'Không tìm thấy dự án trong danh mục đã công bố'} />}</section>;

  const reports = project.boards.filter(board => /cap nhat theo ky|bao cao dinh ky/.test(normalizeProjectText(board.name)));
  const taskBoards = project.boards.filter(board => !reports.includes(board));
  const editId = query.get('chinh-sua');
  const issueBoard = editId && project.issueBoards.find(board => board.issues.some(issue => issue.id === editId));
  const issueToEdit = issueBoard ? issueBoard.issues.find(issue => issue.id === editId) : null;
  const activeEditor = editor ?? (issueToEdit && issueBoard ? { kind: 'issue' as const, item: issueToEdit, boardId: issueBoard.id } : null);
  const tabs = [
    { key: 'tong-quan', label: 'Thông tin dự án', children: <ProjectOverview project={project} /> },
    { key: 'gantt', label: 'Tiến độ Gantt', children: <ProjectGantt key={project.id} project={project} onEdit={item => setEditor({ kind: 'roadmap', item })} /> },
    { key: 'cong-viec', label: 'Công việc', children: <TaskList key={`${project.id}-tasks`} project={project} boards={taskBoards} empty="Dự án chưa có công việc phù hợp" onEdit={setEditor} /> },
    { key: 'bao-cao', label: 'Cập nhật theo kỳ', children: <>
      <div className="sn-section-heading"><h3>Đánh giá tiến độ</h3><Button type="primary" icon={<Plus size={16} />} onClick={() => setEditor({ kind: 'checkin' })}>Cập nhật tiến độ</Button></div>
      {project.checkins.length ? [...project.checkins].sort((a, b) => (b.date ?? '').localeCompare(a.date ?? '')).map(checkin => {
        const details = checkin.details ?? [];
        const snapshot = details.find(isReportSnapshot);
        const otherDetails = details.filter(field => !isReportSnapshot(field));
        return <div key={checkin.id} className="sn-detail-section sn-checkin">
          <div className="sn-section-heading"><strong>{formatProjectDate(checkin.date)}{checkin.author && ` · ${checkin.author}`}</strong><div className="sn-actions"><HealthBadge health={checkin.label} /><Button size="small" onClick={() => setEditor({ kind: 'checkin', item: checkin })}>Sửa báo cáo</Button></div></div>
          {checkin.progress != null && <p className="sn-meta">Tiến độ theo báo cáo · {formatProjectNumber(checkin.progress)}%</p>}
          <p className="sn-multiline">{checkin.note || 'Chưa có nội dung'}</p>
          {snapshot && <ProjectReportSnapshot value={snapshot.value} />}
          {otherDetails.length > 0 && <FieldList fields={otherDetails} />}
        </div>;
      }) : <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="Dự án chưa có đánh giá tiến độ" />}
      {reports.length > 0 && <div className="sn-report-tasks"><h3>Công việc báo cáo theo kỳ</h3><TaskList key={`${project.id}-reports`} project={project} boards={reports} empty="Không có công việc báo cáo phù hợp" onEdit={setEditor} /></div>}
    </> },
    { key: 'vuong-mac', label: 'Vướng mắc, vấn đề', children: <IssueList key={project.id} project={project} onEdit={setEditor} /> },
    { key: 'tai-lieu', label: 'Tài liệu', children: <>
      {project.documents.length ? <ul className="sn-timed-list">{project.documents.map(document => <li key={document.id}>
        <span><strong>{document.name || 'Tài liệu'}</strong><small>{document.kind === 'folder' ? 'Thư mục' : document.kind === 'file' ? 'Tệp' : 'Tài liệu'}
          {document.parentId && ` · ${project.documents.find(item => item.id === document.parentId)?.name || ''}`}</small>
          {document.text && <p className="sn-multiline">{document.text}</p>}<FieldList fields={document.details ?? []} />
        </span>
        <span>{formatProjectDate(document.updatedAt)} {document.storageId && (isProjectWebHost()
          ? <Button size="small" icon={<Download size={14} />} onClick={() => void downloadPublishedProjectDocument(document).catch(error => message.error(error.message))}>Tải tệp</Button>
          : <Button size="small" href={projectDocumentUrl(project.id, document.id)} icon={<Download size={14} />}>Tải tệp</Button>)}</span>
      </li>)}</ul>
        : <Empty description="Dự án chưa có tài liệu trong danh mục đã nhập" />}
    </> },
    { key: 'nhat-ky', label: 'Nhật ký', children: project.activity?.length ? <ul className="sn-timed-list">
      {[...project.activity].sort((a, b) => (b.date ?? '').localeCompare(a.date ?? '')).map(entry => <li key={entry.id}>
        <span><strong>{entry.title}</strong>{entry.author && <small>{entry.author}</small>}</span><span>{formatProjectDate(entry.date)}</span>
      </li>)}
    </ul> : <Empty description="Chưa có nhật ký cập nhật" /> },
  ];
  const requested = query.get('phan');
  const active = tabs.some(tab => tab.key === requested) ? requested! : 'tong-quan';

  return <section className="sn-page sn-detail">
    {back}
    <header className="sn-detail-header">
      <div><div className="sn-detail-labels"><Tag color="blue">{project.code || 'Dự án'}</Tag><HealthBadge health={project.health} />
        <span>{projectStatus[project.status] ?? 'Chưa rõ trạng thái'}</span><span>{projectPriority[project.priority] && `Ưu tiên ${projectPriority[project.priority].toLowerCase()}`}</span></div>
        <h1>{project.name}</h1>
        <div className="sn-detail-meta"><span><CalendarDays size={15} /> {formatProjectDate(project.start)} – {formatProjectDate(project.end)}</span>
          {project.stage && <span>{project.stage}</span>}<span>Cập nhật {formatProjectDate(project.updatedAt)}</span></div>
      </div>
      <div className="sn-actions">
        <Button icon={<Pencil size={15} />} onClick={() => setEditor({ kind: 'project' })}>Sửa hồ sơ</Button>
        <Button type="primary" icon={<Plus size={16} />} onClick={() => setEditor({ kind: 'checkin' })}>Cập nhật tiến độ</Button>
        <Button icon={<Send size={15} />} onClick={() => setQuery({ phan: 'vuong-mac' })}>Vướng mắc, vấn đề</Button>
      </div>
    </header>
    {error && <Alert className="sn-status-message" type="warning" showIcon message={error} />}
    <div className="sn-panel sn-detail-panel"><Tabs activeKey={active} items={tabs} onChange={key => setQuery({ phan: key }, { replace: true })} /></div>
    {activeEditor && <ProjectEditDialog project={project} editor={activeEditor} revision={data.revision} onClose={() => {
      setEditor(null);
      if (editId) setQuery({ phan: 'vuong-mac' }, { replace: true });
    }} />}
  </section>;
}
