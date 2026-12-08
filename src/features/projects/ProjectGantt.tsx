import { useMemo, useRef, useState } from 'react';
import { Button, Empty, Segmented, Tag } from 'antd';
import { CalendarDays, ChevronDown, ChevronRight, Diamond, LocateFixed, Pencil } from 'lucide-react';
import {
  formatProjectDate, formatProjectNumber, taskStatus,
} from '../../services/projectRegistry';
import type { RoadmapEntry, RegistryProject } from '../../services/projectRegistry';

type Scale = 'week' | 'month' | 'quarter';
type TimelineRow = RoadmapEntry & { level: number; expandable: boolean };

const DAY_MS = 86_400_000;
const DAY_OFFSET_MS = 7 * 3_600_000;
const delayLabelSpace = 112;
const dayIndex = (value: string | null) => {
  const time = value ? Date.parse(value) : NaN;
  return Number.isFinite(time) ? Math.floor((time + DAY_OFFSET_MS) / DAY_MS) : null;
};
const dayOf = (year: number, month: number, day = 1) => Date.UTC(year, month, day) / DAY_MS;
const calendarDate = (day: number) => new Date(day * DAY_MS);

function buildTicks(first: number, last: number, scale: Scale) {
  const date = calendarDate(first);
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth();
  const step = scale === 'quarter' ? 3 : 1;
  const startMonth = Math.floor(month / step) * step;
  const start = scale === 'week' ? first - (date.getUTCDay() + 6) % 7 : dayOf(year, startMonth);
  const ticks: { start: number; end: number; label: string }[] = [];

  for (let tickStart = start, index = 0; tickStart <= last; index++) {
    const tickEnd = scale === 'week' ? tickStart + 7 : dayOf(year, startMonth + (index + 1) * step);
    const tickDate = calendarDate(tickStart);
    const monthLabel = tickDate.getUTCMonth() + 1;
    const yearLabel = tickDate.getUTCFullYear();
    const label = scale === 'week' ? `${tickDate.getUTCDate()}/${monthLabel}/${yearLabel}`
      : scale === 'quarter' ? `Quý ${Math.ceil(monthLabel / 3)}/${yearLabel}` : `Tháng ${monthLabel}/${yearLabel}`;
    ticks.push({ start: tickStart, end: tickEnd, label });
    tickStart = tickEnd;
  }
  return ticks;
}

function buildRows(entries: RoadmapEntry[], collapsed: Set<string>) {
  const index = new Map(entries.map(entry => [entry.id, entry]));
  const children = new Map<string | null, RoadmapEntry[]>();
  for (const entry of [...entries].sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity))) {
    const parent = entry.parentId && entry.parentId !== entry.id && index.has(entry.parentId) ? entry.parentId : null;
    const group = children.get(parent) ?? [];
    group.push(entry);
    children.set(parent, group);
  }
  const visited = new Set<string>();
  const rows: TimelineRow[] = [];
  function visit(entry: RoadmapEntry, level: number, hidden: boolean) {
    if (visited.has(entry.id)) return;
    visited.add(entry.id);
    const descendants = children.get(entry.id) ?? [];
    if (!hidden) rows.push({ ...entry, level, expandable: descendants.length > 0 });
    descendants.forEach(child => visit(child, level + 1, hidden || collapsed.has(entry.id)));
  }
  (children.get(null) ?? []).forEach(entry => visit(entry, 0, false));
  entries.forEach(entry => visit(entry, 0, false));
  return rows;
}

function rowDates(entry: RoadmapEntry) {
  const start = dayIndex(entry.start);
  const end = dayIndex(entry.end);
  if (entry.kind === 'milestone' || start == null || end == null) return { start: end ?? start, end: end ?? start, point: true };
  return { start, end: Math.max(start, end), point: false };
}

function overdueDays(entry: RoadmapEntry, today: number) {
  const deadline = dayIndex(entry.end);
  return deadline == null || entry.status === 10 ? 0 : Math.max(0, today - deadline);
}

const delayLabel = (days: number) => `${formatProjectNumber(days)} ngày trễ`;
const entryLabel = (entry: RoadmapEntry) => ({ phase: 'Giai đoạn', workpackage: 'Gói công việc', milestone: 'Mốc dự án' })[entry.kind] || 'Hạng mục';

export function ProjectGantt({ project, onEdit }: { project: RegistryProject; onEdit: (entry: RoadmapEntry) => void }) {
  const [scale, setScale] = useState<Scale>('month');
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());
  const [selected, setSelected] = useState<string | null>(null);
  const [today] = useState(() => dayIndex(new Date().toISOString())!);
  const scroll = useRef<HTMLDivElement>(null);
  const entries = useMemo<RoadmapEntry[]>(() => {
    const knownIds = new Set(project.roadmap.map(entry => entry.id));
    return [...project.roadmap, ...project.milestones.filter(milestone => !knownIds.has(milestone.id)).map(milestone => ({
      ...milestone, kind: 'milestone', parentId: null, start: null, order: null, progress: null,
    }))];
  }, [project]);
  const rows = useMemo(() => buildRows(entries, collapsed), [entries, collapsed]);
  const dated = entries.flatMap(entry => [dayIndex(entry.start), dayIndex(entry.end)]).filter((day): day is number => day != null);
  const selectedRow = entries.find(entry => entry.id === selected);
  const selectedDelay = selectedRow ? overdueDays(selectedRow, today) : 0;

  if (!entries.length || !dated.length) {
    return <><Empty description={entries.length ? 'Lộ trình chưa có ngày để vẽ biểu đồ Gantt' : 'Dự án chưa có lộ trình'} />
      {entries.length > 0 && <ul>{entries.map(entry => <li key={entry.id}>{entry.name}</li>)}</ul>}</>;
  }

  const bounds = [...dated, dayIndex(project.start), dayIndex(project.end)].filter((day): day is number => day != null);
  const showsDelay = rows.some(row => overdueDays(row, today) > 0);
  if (showsDelay) bounds.push(today);
  const ticks = buildTicks(Math.min(...bounds), Math.max(...bounds), scale);
  const start = ticks[0].start;
  const end = ticks[ticks.length - 1].end;
  const dayWidth = scale === 'week' ? 13 : scale === 'month' ? 3.4 : 1.45;
  const todayWithin = today >= start && today < end;
  const todayPosition = (today - start + 0.5) * dayWidth;
  const timelineWidth = Math.max((end - start) * dayWidth, showsDelay ? todayPosition + delayLabelSpace : 0);
  const showToday = () => scroll.current?.scrollTo({ left: Math.max(0, (today - start) * dayWidth - 35), behavior: 'smooth' });

  function toggle(id: string) {
    const next = new Set(collapsed);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setCollapsed(next);
  }

  return <div className="sn-gantt">
    <div className="sn-actions sn-gantt-toolbar">
      <Segmented<Scale> aria-label="Tỷ lệ thời gian biểu đồ Gantt" value={scale} onChange={setScale}
        options={[{ label: 'Tuần', value: 'week' }, { label: 'Tháng', value: 'month' }, { label: 'Quý', value: 'quarter' }]} />
      <Button icon={<LocateFixed size={15} />} disabled={!todayWithin} onClick={showToday}>Hôm nay</Button>
      <Button onClick={() => setCollapsed(new Set())} disabled={!collapsed.size}>Mở mọi giai đoạn</Button>
    </div>
    <div className="sn-gantt-scroll" ref={scroll} tabIndex={0} aria-label="Biểu đồ Gantt có thể cuộn ngang">
      <div className="sn-gantt-grid" style={{ gridTemplateColumns: `var(--sn-gantt-label) ${timelineWidth}px` }}>
        <div className="sn-gantt-name sn-gantt-head">Giai đoạn, gói việc và cột mốc</div>
        <div className="sn-gantt-head sn-gantt-ticks">
          {ticks.map(tick => <div key={tick.start} style={{ width: (tick.end - tick.start) * dayWidth }}>{tick.label}</div>)}
        </div>
        {rows.map(row => {
          const dates = rowDates(row);
          const active = row.id === selected;
          const className = row.kind === 'phase' ? 'phase' : row.kind === 'milestone' ? 'milestone' : 'package';
          const delay = overdueDays(row, today);
          const delayText = delay > 0 ? delayLabel(delay) : '';
          const delayWidth = (delay - (dates.point ? 0 : 0.5)) * dayWidth;
          const color = row.status === 10 ? 'done' : delay > 0 ? 'overdue' : 'scheduled';
          const range = [formatProjectDate(row.start), formatProjectDate(row.end)].join(' – ');
          return <div key={row.id} className={`sn-gantt-row ${active ? 'is-selected' : ''}`}>
            <div className="sn-gantt-name" style={{ paddingInlineStart: 12 + row.level * 18 }}>
              {row.expandable ? <button type="button" className="sn-icon-button" aria-expanded={!collapsed.has(row.id)} aria-label={`${collapsed.has(row.id) ? 'Mở' : 'Thu gọn'} ${row.name}`} onClick={() => toggle(row.id)}>
                {collapsed.has(row.id) ? <ChevronRight size={15} /> : <ChevronDown size={15} />}
              </button> : <span className="sn-gantt-row-icon">{row.kind === 'milestone' && <Diamond size={11} />}</span>}
              <button type="button" className="sn-gantt-item" title={row.name} aria-pressed={active} onClick={() => setSelected(row.id)}>{row.name}</button>
            </div>
            <div className="sn-gantt-track">
              {ticks.map(tick => <span className="sn-gantt-gridline" key={tick.start} style={{ left: (tick.start - start) * dayWidth }} />)}
              {todayWithin && <span className="sn-gantt-today" title="Hôm nay" style={{ left: todayPosition }} />}
              {dates.start != null && dates.end != null && <button type="button" className={`sn-gantt-bar ${className} ${color} ${dates.point ? 'is-point' : ''}`}
                style={{ left: (dates.start - start + (dates.point ? 0.5 : 0)) * dayWidth, width: dates.point ? undefined : Math.max(dayWidth, (dates.end - dates.start + 1) * dayWidth) }}
                title={`${row.name} · ${range}${delayText ? ` · ${delayText}` : ''}`} aria-label={`${row.name}, ${range}${delayText ? `, ${delayText}` : ''}`} onClick={() => setSelected(row.id)}>
                {!dates.point && row.progress != null && <span style={{ width: `${Math.max(0, Math.min(100, row.progress))}%` }} />}
              </button>}
              {delay > 0 && <>
                <span className={`sn-gantt-delay ${className}`} style={{ left: todayPosition - delayWidth, width: delayWidth }} aria-hidden="true" />
                <span className="sn-gantt-delay-label" style={{ left: todayPosition + 7 }} aria-hidden="true">{delayText}</span>
              </>}
            </div>
          </div>;
        })}
      </div>
    </div>
    <div className="sn-gantt-legend"><span><i className="scheduled" /> Đang theo dõi</span><span><i className="done" /> Hoàn thành</span><span><i className="overdue" /> Đã qua hạn</span><span><Diamond size={12} /> Cột mốc hoặc một ngày</span></div>
    {selectedRow && <div className="sn-gantt-inspector" aria-live="polite">
      <div><Tag>{entryLabel(selectedRow)}</Tag><strong>{selectedRow.name}</strong></div>
      <span><CalendarDays size={15} /> {formatProjectDate(selectedRow.start)} – {formatProjectDate(selectedRow.end)}</span>
      <span>{taskStatus[selectedRow.status] ?? 'Chưa rõ trạng thái'}{selectedRow.progress != null && ` · ${formatProjectNumber(selectedRow.progress)}%`}</span>
      {selectedDelay > 0 && <Tag color="error">{delayLabel(selectedDelay)}</Tag>}
      {project.roadmap.some(row => row.id === selectedRow.id) && <Button size="small" icon={<Pencil size={13} />} onClick={() => onEdit(selectedRow)}>Sửa hạng mục</Button>}
      {selectedRow.note && <p className="sn-multiline">{selectedRow.note}</p>}
      {selectedRow.details?.map(field => <span key={field.code}>{field.label} · {field.value ?? '—'}</span>)}
    </div>}
  </div>;
}
