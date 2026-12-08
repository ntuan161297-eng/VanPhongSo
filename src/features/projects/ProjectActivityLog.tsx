import { useState } from 'react';
import { Button, Empty, Tag } from 'antd';
import { Activity, CalendarDays, Clock, Pencil, Plus, RefreshCw, Trash2, UserRound } from 'lucide-react';
import { formatProjectDate, issueStatus, projectHealth, taskStatus } from '../../services/projectRegistry';
import type { RegistryProject } from '../../services/projectRegistry';

type Entry = NonNullable<RegistryProject['activity']>[number];
type ActivityKind = 'created' | 'updated' | 'status' | 'assigned' | 'removed' | 'other';
type Action = { kind: ActivityKind; label: string; subject?: string; detail?: string; status?: { label: string; color?: string } };

const pageSize = 16;
const subjectToken = '\uFFFC';
const subjectSuffix = ` ${subjectToken}`;
const icons = { created: Plus, updated: Pencil, status: RefreshCw, assigned: UserRound, removed: Trash2, other: Activity };
const clock = new Intl.DateTimeFormat('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });

const actions: Record<string, [ActivityKind, string]> = {
  'created project': ['created', 'Tạo dự án'],
  'created task': ['created', 'Tạo công việc'],
  'created group': ['created', 'Tạo nhóm công việc'],
  'created board': ['created', 'Tạo bảng công việc'],
  'created document': ['created', 'Thêm tài liệu'],
  'created roadmap phase': ['created', 'Thêm giai đoạn vào lộ trình'],
  'created outcome': ['created', 'Thêm kết quả dự kiến'],
  'created milestone': ['created', 'Tạo cột mốc'],
  'created issue': ['created', 'Ghi nhận vướng mắc'],
  'edited the project': ['updated', 'Cập nhật dự án'],
  'edited the task': ['updated', 'Cập nhật công việc'],
  'edited the roadmap phase': ['updated', 'Cập nhật giai đoạn lộ trình'],
  'edited the milestone': ['updated', 'Cập nhật cột mốc'],
  'edited the name of': ['updated', 'Đổi tên'],
  'edited the title of': ['updated', 'Đổi tiêu đề'],
  'edited the deadline of': ['updated', 'Đổi hạn hoàn thành'],
  'edited the end time of': ['updated', 'Đổi thời điểm kết thúc'],
  'edited the progress_mode of': ['updated', 'Đổi cách theo dõi tiến độ'],
  'edited the work package of': ['updated', 'Đổi gói công việc'],
  'edited the dependencies of': ['updated', 'Cập nhật quan hệ phụ thuộc'],
  'removed roadmap phase': ['removed', 'Xóa giai đoạn khỏi lộ trình'],
  'removed board': ['removed', 'Xóa bảng công việc'],
};

const statusLabels: Record<string, NonNullable<Action['status']>> = {
  active: { label: taskStatus[1], color: 'processing' },
  done: { label: taskStatus[10], color: 'success' },
  investigating: { label: issueStatus[1], color: 'processing' },
  'on hold': { label: issueStatus[5], color: 'warning' },
  resolved: { label: issueStatus[10], color: 'success' },
  'on track': { label: projectHealth.on_track.label, color: 'success' },
  'at risk': { label: projectHealth.at_risk.label, color: 'warning' },
  'off track': { label: projectHealth.off_track.label, color: 'error' },
};

function readTitle(title: string): Action {
  const template = document.createElement('template');
  template.innerHTML = title;
  const content = template.content;
  content.querySelectorAll('script, style, template').forEach(node => node.remove());
  const plain = (content.textContent ?? '').replace(/<\/?(?:b|strong)>/gi, '').trim();
  const values: string[] = [];
  for (const node of content.querySelectorAll('b, strong')) {
    if (!content.contains(node)) continue;
    values.push(node.textContent?.trim() ?? '');
    node.replaceWith(subjectToken);
  }
  const pattern = (content.textContent ?? '').trim().replace(/\s+/g, ' ');
  const lookup = pattern.toLowerCase();
  const status = (value: string) => statusLabels[value.toLowerCase()] ?? (value ? { label: value } : undefined);

  if (values.length === 1 && lookup.endsWith(subjectSuffix)) {
    const prefix = lookup.slice(0, -subjectSuffix.length);
    if (prefix === 'created check-in') return { kind: 'status', label: 'Ghi nhận đánh giá tiến độ', status: status(values[0]) };
    const owners = pattern.slice(0, -subjectSuffix.length).match(/^added (.+) as project owners to the project$/i);
    if (owners) return { kind: 'assigned', label: 'Bổ sung chủ dự án', subject: values[0], detail: `Chủ dự án · ${owners[1]}` };
    const action = actions[prefix];
    if (action) return { kind: action[0], label: action[1], subject: values[0] };
  }
  if (values.length === 2) {
    if (lookup === `assign task ${subjectToken} to ${subjectToken}`) {
      return { kind: 'assigned', label: 'Giao công việc', subject: values[0], detail: `Người phụ trách · ${values[1]}` };
    }
    const set = lookup.match(/^set the (task|issue) \uFFFC as \uFFFC$/u);
    const mark = lookup.match(/^mark \uFFFC the (task|issue) \uFFFC$/u);
    const entity = set?.[1] ?? mark?.[1];
    if (entity) return {
      kind: 'status', label: entity === 'task' ? 'Đổi trạng thái công việc' : 'Đổi trạng thái vướng mắc',
      subject: values[set ? 0 : 1], status: status(values[set ? 1 : 0]),
    };
  }
  return { kind: 'other', label: plain || 'Hoạt động dự án' };
}

export function ProjectActivityLog({ entries }: { entries: Entry[] }) {
  const [limit, setLimit] = useState(pageSize);
  if (!entries.length) return <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="Chưa có nhật ký cập nhật" />;

  const lines = entries.map(entry => ({ entry, time: entry.date ? Date.parse(entry.date) : NaN }))
    .sort((a, b) => (Number.isNaN(b.time) ? -Infinity : b.time) - (Number.isNaN(a.time) ? -Infinity : a.time))
    .slice(0, limit);
  const groups = new Map<string, typeof lines>();
  for (const line of lines) {
    const day = Number.isNaN(line.time) ? 'Không rõ ngày' : formatProjectDate(line.entry.date);
    const group = groups.get(day) ?? [];
    group.push(line);
    groups.set(day, group);
  }

  return <section className="sn-activity-log" aria-label="Nhật ký hoạt động dự án">
    {[...groups].map(([day, group]) => <section className="sn-activity-day" key={day}>
      <h3><CalendarDays size={16} aria-hidden="true" /> {day}</h3>
      <ol className="sn-activity-entries">{group.map(({ entry, time }) => {
        const action = readTitle(entry.title);
        const Icon = icons[action.kind];
        return <li className={`sn-activity-entry sn-activity-${action.kind}`} key={entry.id}>
          <span className="sn-activity-node"><Icon size={15} aria-hidden="true" /></span>
          <div className="sn-activity-card">
            <div className="sn-activity-card-heading">
              <strong>{action.label}</strong>
              {action.status && <Tag color={action.status.color}>{action.status.label}</Tag>}
            </div>
            {action.subject && <p className="sn-activity-subject">{action.subject}</p>}
            {(entry.author || action.detail || !Number.isNaN(time)) && <div className="sn-activity-meta">
              {entry.author && <span><UserRound size={13} aria-hidden="true" />{entry.author}</span>}
              {action.detail && <span>{action.detail}</span>}
              {!Number.isNaN(time) && <time dateTime={entry.date ?? undefined}><Clock size={13} aria-hidden="true" />{clock.format(time)}</time>}
            </div>}
          </div>
        </li>;
      })}</ol>
    </section>)}
    <div className="sn-activity-footer">
      <span>{lines.length}/{entries.length} hoạt động</span>
      {entries.length > limit && <Button onClick={() => setLimit(limit + pageSize)}>Xem thêm hoạt động</Button>}
    </div>
  </section>;
}
