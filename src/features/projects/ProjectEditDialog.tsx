import { useState } from 'react';
import { Alert, Form, Input, InputNumber, Modal, Select } from 'antd';
import { useApp } from '../../context/AppContext';
import { issueStatus, projectHealth, projectPriority, projectStatus, saveProjectEdit, taskStatus } from '../../services/projectRegistry';
import type { ProjectCheckin, ProjectField, RegistryIssue, RegistryProject, RegistryTask, RoadmapEntry } from '../../services/projectRegistry';

export type ProjectEditor =
  | { kind: 'project' }
  | { kind: 'task'; item?: RegistryTask; boardId?: string }
  | { kind: 'issue'; item?: RegistryIssue; boardId?: string }
  | { kind: 'directive'; item: RegistryIssue }
  | { kind: 'checkin'; item?: ProjectCheckin }
  | { kind: 'roadmap'; item: RoadmapEntry };

const options = (labels: Record<number, string>) => Object.entries(labels).map(([value, label]) => ({ value: Number(value), label }));
const checkinOptions = [{ value: '', label: 'Chưa đánh giá' }, ...Object.entries(projectHealth).map(([value, health]) => ({ value, label: health.label }))];
const calendar = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh', year: 'numeric', month: '2-digit', day: '2-digit' });
const calendarInput = (date: string | null | undefined) => date ? calendar.format(new Date(date)) : '';
const fieldValue = (field: ProjectField) => typeof field.value === 'number' ? field.value : field.value || null;

function CustomFields({ fields }: { fields: ProjectField[] }) {
  return <div className="sn-editor-grid">{fields.map(field => {
    const numeric = typeof field.value === 'number' || /^(int|float|number|formula)$/.test(field.kind ?? '');
    return <Form.Item key={field.code} name={['fields', field.code]} label={field.label}>
      {numeric ? <InputNumber style={{ width: '100%' }} readOnly={field.kind === 'formula'} /> : <Input />}
    </Form.Item>;
  })}</div>;
}

function Range() {
  return <>
    <Form.Item name="start" label="Ngày bắt đầu"><Input type="date" /></Form.Item>
    <Form.Item name="end" label="Hạn chót"><Input type="date" /></Form.Item>
  </>;
}

export function ProjectEditDialog({ project, editor, revision, onClose }: { project: RegistryProject; editor: ProjectEditor; revision: number; onClose: () => void }) {
  const { user } = useApp();
  const [form] = Form.useForm();
  const [openedRevision] = useState(revision);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const item = 'item' in editor ? editor.item : undefined;
  const input = editor.kind === 'project' ? project : item;
  const existingFields = input && 'fields' in input ? input.fields : [];
  const initial = {
    name: '', description: '', code: '', assignee: '', note: '', resolution: '', stage: '', category: '', taskIds: [], status: 0, priority: 1,
    label: project.health || '', author: user.name, progress: null, roadmapId: null, ...input,
    start: calendarInput(input && 'start' in input ? input.start : null), end: calendarInput(input && 'end' in input ? input.end : null),
    date: calendarInput(editor.kind === 'checkin' ? editor.item?.date : null),
    owners: project.owners.join('\n'), latitude: project.coordinates?.[0] ?? null, longitude: project.coordinates?.[1] ?? null,
    boardId: 'boardId' in editor ? editor.boardId : undefined,
    fields: Object.fromEntries(existingFields.map(field => [field.code, fieldValue(field)])),
  };
  const title = editor.kind === 'project' ? 'Sửa hồ sơ dự án' : editor.kind === 'task' ? (item ? 'Sửa công việc' : 'Thêm công việc')
    : editor.kind === 'issue' ? (item ? 'Cập nhật vướng mắc' : 'Ghi nhận vướng mắc, vấn đề')
      : editor.kind === 'directive' ? 'Đôn đốc xử lý vướng mắc' : editor.kind === 'roadmap' ? 'Sửa hạng mục Gantt'
        : item ? 'Sửa báo cáo tiến độ' : 'Cập nhật tiến độ';

  async function submit(values: typeof initial) {
    setSaving(true);
    setError('');
    const originalStart = input && 'start' in input ? input.start : null;
    const originalEnd = input && 'end' in input ? input.end : null;
    const originalDate = editor.kind === 'checkin' ? editor.item?.date : null;
    const originalTime = (value: string | undefined, original: string | null | undefined) => value && value === calendarInput(original) ? original : value || null;
    const fields = Object.fromEntries(existingFields.filter(field => field.kind !== 'formula' && values.fields?.[field.code] !== initial.fields[field.code])
      .map(field => [field.code, values.fields?.[field.code] ?? null]));
    try {
      const hasCoordinates = values.latitude != null || values.longitude != null;
      if (editor.kind === 'project' && hasCoordinates && (values.latitude == null || values.longitude == null)) throw new Error('Nhập cả vĩ độ và kinh độ.');
      await saveProjectEdit({ projectId: project.id, revision: openedRevision, kind: editor.kind, entityId: item?.id, actor: user.name,
        boardId: values.boardId || ('boardId' in editor ? editor.boardId : undefined), values: {
          ...initial, ...values, fields, coordinates: hasCoordinates ? [values.latitude, values.longitude] : null,
          start: originalTime(values.start, originalStart), end: originalTime(values.end, originalEnd), date: originalTime(values.date, originalDate),
          progress: values.progress ?? null,
        } });
      onClose();
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Không lưu được hồ sơ.');
    } finally {
      setSaving(false);
    }
  }

  const name = <Form.Item name="name" label={editor.kind === 'project' ? 'Tên dự án' : editor.kind === 'issue' ? 'Tên vướng mắc' : 'Tên công việc / hạng mục'}
    rules={[{ required: true, whitespace: true, message: 'Nhập tên.' }]}><Input /></Form.Item>;
  const note = <Form.Item name="note" label={editor.kind === 'checkin' ? 'Nội dung cập nhật' : editor.kind === 'directive' ? 'Nội dung đôn đốc' : 'Nội dung'}
    rules={editor.kind === 'checkin' || editor.kind === 'directive' ? [{ required: true, whitespace: true, message: 'Nhập nội dung.' }] : undefined}>
    <Input.TextArea autoSize={{ minRows: 3, maxRows: 9 }} /></Form.Item>;
  const status = <Form.Item name="status" label="Trạng thái"><Select options={options(editor.kind === 'issue' ? issueStatus : editor.kind === 'task' ? taskStatus : projectStatus)} /></Form.Item>;
  const urgency = <Form.Item name="priority" label="Mức ưu tiên"><Select options={options(projectPriority)} /></Form.Item>;
  const assignee = <Form.Item name="assignee" label="Người phụ trách"><Input /></Form.Item>;
  const progress = <Form.Item name="progress" label="Tiến độ (%)"><InputNumber min={0} max={100} style={{ width: '100%' }} /></Form.Item>;

  return <Modal open title={title} width={760} okText="Lưu" cancelText="Hủy" onCancel={saving ? undefined : onClose} maskClosable={!saving}
    confirmLoading={saving} onOk={() => form.submit()} destroyOnHidden>
    {error && <Alert type="error" showIcon message={error} style={{ marginBottom: 12 }} />}
    <Form form={form} layout="vertical" initialValues={initial} onFinish={submit} disabled={saving}>
      {editor.kind === 'project' && <>{name}<div className="sn-editor-grid">
        <Form.Item name="code" label="Mã dự án"><Input /></Form.Item>{status}{urgency}<Form.Item name="stage" label="Giai đoạn"><Input /></Form.Item><Range />
        <Form.Item name="owners" label="Chủ dự án (mỗi người một dòng)"><Input.TextArea autoSize /></Form.Item>
        <Form.Item name="latitude" label="Vĩ độ"><InputNumber min={-90} max={90} style={{ width: '100%' }} /></Form.Item>
        <Form.Item name="longitude" label="Kinh độ"><InputNumber min={-180} max={180} style={{ width: '100%' }} /></Form.Item>
      </div><Form.Item name="description" label="Mô tả"><Input.TextArea autoSize={{ minRows: 3, maxRows: 9 }} /></Form.Item>
        <CustomFields fields={existingFields} /></>}
      {editor.kind === 'task' && <>{name}<div className="sn-editor-grid">
        {!item && project.boards.length > 1 && <Form.Item name="boardId" label="Bảng công việc"><Select options={project.boards.map(board => ({ value: board.id, label: board.name }))} /></Form.Item>}
        <Form.Item name="code" label="Mã công việc"><Input /></Form.Item>{status}{urgency}{assignee}<Range />
        <Form.Item name="roadmapId" label="Hạng mục Gantt"><Select allowClear options={project.roadmap.map(row => ({ value: row.id, label: row.name }))} /></Form.Item>
      </div>{note}<CustomFields fields={existingFields} /></>}
      {editor.kind === 'issue' && <>{name}<div className="sn-editor-grid">
        <Form.Item name="code" label="Mã vướng mắc"><Input /></Form.Item>{status}{urgency}{assignee}
        <Form.Item name="end" label="Hạn xử lý"><Input type="date" /></Form.Item><Form.Item name="category" label="Nhóm vướng mắc"><Input /></Form.Item>
        <Form.Item name="taskIds" label="Công việc liên quan"><Select mode="multiple" options={project.boards.flatMap(board => board.tasks).map(task => ({ value: task.id, label: task.name }))} /></Form.Item>
      </div>{note}<Form.Item name="resolution" label="Kết quả xử lý"><Input.TextArea autoSize /></Form.Item></>}
      {editor.kind === 'directive' && <><p>{editor.item.name}</p><div className="sn-editor-grid">{assignee}
        <Form.Item name="end" label="Hạn xử lý"><Input type="date" /></Form.Item>
        <Form.Item name="author" label="Người đôn đốc"><Input /></Form.Item></div>{note}</>}
      {editor.kind === 'checkin' && <><div className="sn-editor-grid">
        <Form.Item name="label" label="Đánh giá tiến độ"><Select options={checkinOptions} /></Form.Item>{progress}
        <Form.Item name="date" label="Ngày báo cáo"><Input type="date" /></Form.Item>
        <Form.Item name="author" label="Người cập nhật"><Input /></Form.Item>
      </div>{note}</>}
      {editor.kind === 'roadmap' && <>{name}<div className="sn-editor-grid">{status}{progress}<Range /></div>{note}</>}
    </Form>
  </Modal>;
}
