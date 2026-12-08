import {
  formatProjectDate, formatProjectNumber, isProjectReportBoard, issueStatus, normalizeProjectText, projectDetailUrl,
  projectField, projectHealth, projectStatus,
} from '../../services/projectRegistry';
import type { RegistryProject } from '../../services/projectRegistry';

export interface ProjectAnswer {
  summary: string;
  items: { key: string; title: string; detail: string; href: string }[];
}

const dayMs = 86_400_000;
const vietnamOffset = 7 * 3_600_000;
const vietnamDay = (time: number) => Math.floor((time + vietnamOffset) / dayMs);
const active = (status: number) => status >= 0 && status !== 10;
const words = (value: string) => normalizeProjectText(value).replace(/[^a-z0-9]+/g, ' ').trim();
const includesPhrase = (text: string, phrase: string) => !!phrase && ` ${text} `.includes(` ${phrase} `);
const dateOrder = (a: string | null, b: string | null) => (a ?? '9999').localeCompare(b ?? '9999');
const details = (...values: (string | undefined | null)[]) => values.filter(Boolean).join(' · ');

function projectSummary(project: RegistryProject, question: string) {
  const { stats } = project;
  const updated = [...project.checkins].sort((a, b) => dateOrder(b.date ?? '', a.date ?? ''))[0];
  const information = [
    projectHealth[project.health]?.label, projectStatus[project.status], project.stage,
    stats.total != null && stats.done != null ? `${stats.done}/${stats.total} công việc hoàn thành` : null,
    updated?.progress != null ? `Tiến độ theo báo cáo ngày ${formatProjectDate(updated.date)} là ${formatProjectNumber(updated.progress)}%` : null,
    project.end && `Hạn ${formatProjectDate(project.end)}`,
  ];
  if (/\b(von|dau tu|giai ngan)\b/.test(question)) {
    const funding = projectField(project, 'Nguồn vốn');
    const budget = projectField(project, 'Tổng mức đầu tư (tỷ đồng)');
    if (funding != null) information.push(String(funding));
    if (budget != null) information.push(`Tổng mức đầu tư ${typeof budget === 'number' ? formatProjectNumber(budget) : budget} tỷ đồng`);
  }
  if (/\b(phu trach|chu du an|chu dau tu|ai quan ly)\b/.test(question)) {
    const investor = projectField(project, 'Chủ đầu tư');
    if (project.owners.length) information.push(`Chủ dự án ${project.owners.join(', ')}`);
    if (investor != null) information.push(`Chủ đầu tư ${investor}`);
  }
  return { key: project.id, title: project.name, detail: details(...information), href: projectDetailUrl(project.id) };
}

export function answerProjectQuestion(
  question: string,
  projects: RegistryProject[],
  userName: string,
  now = Date.now(),
): ProjectAnswer {
  const text = words(question);
  const matchingCodes = projects.filter(project => includesPhrase(text, words(project.code)));
  const namedProjects = matchingCodes.length ? matchingCodes : projects.filter(project => {
    const name = words(project.name).replace(/^du an /, '');
    const prefix = name.split(' ').slice(0, 3).join(' ');
    return includesPhrase(text, name) || (prefix.length >= 12 && includesPhrase(text, prefix));
  });
  const scope = namedProjects.length ? namedProjects : projects;
  const today = vietnamDay(now);
  const overdue = /\b(qua han|tre han|tre tien do|bao nhieu ngay tre)\b/.test(text);
  const week = /\btuan nay\b/.test(text);
  const personal = /\b(cua toi|giao cho toi|toi co nhung viec|cua minh|toi phu trach)\b/.test(text);
  const isTask = /\b(cong viec|viec|nhiem vu)\b/.test(text);
  const isProject = /\bdu an\b/.test(text);

  if (/\b(vuong mac|van de)\b/.test(text)) {
    const rows = scope.flatMap(project => project.issueBoards.flatMap(board => board.issues)
      .filter(issue => active(issue.status) && (!overdue || (issue.end && vietnamDay(Date.parse(issue.end)) < today)))
      .map(issue => ({ project, issue }))).sort((a, b) => dateOrder(a.issue.end, b.issue.end));
    return {
      summary: rows.length ? `Có ${rows.length} vướng mắc ${overdue ? 'đã quá hạn xử lý' : 'đang mở'}.` : 'Chưa ghi nhận vướng mắc phù hợp trong phạm vi đang xem.',
      items: rows.map(({ project, issue }) => ({
        key: `${project.id}/${issue.id}`,
        title: issue.name,
        detail: details(project.code || project.name, issueStatus[issue.status], issue.assignee, issue.end && `Hạn ${formatProjectDate(issue.end)}`),
        href: `${projectDetailUrl(project.id)}?phan=vuong-mac`,
      })),
    };
  }

  if (/\b(cot moc|moc)\b/.test(text)) {
    const rows = scope.flatMap(project => project.milestones.flatMap(milestone => {
      const due = milestone.end ? vietnamDay(Date.parse(milestone.end)) : NaN;
      const matches = overdue ? due < today : due >= today && due <= today + 30;
      return active(milestone.status) && matches ? [{ project, milestone }] : [];
    })).sort((a, b) => dateOrder(a.milestone.end, b.milestone.end));
    return {
      summary: rows.length ? `Có ${rows.length} cột mốc ${overdue ? 'đã quá hạn' : 'đến hạn trong 30 ngày tới'}.` : `Chưa ghi nhận cột mốc ${overdue ? 'quá hạn' : 'đến hạn trong 30 ngày tới'}.`,
      items: rows.map(({ project, milestone }) => ({
        key: `${project.id}/${milestone.id}`, title: milestone.name,
        detail: details(project.code || project.name, `Hạn ${formatProjectDate(milestone.end)}`),
        href: `${projectDetailUrl(project.id)}?phan=gantt`,
      })),
    };
  }

  if (isTask || week || personal || (overdue && !isProject && !namedProjects.length)) {
    const monday = today - (today + 3) % 7;
    const tasks = scope.flatMap(project => project.boards.flatMap(board => board.tasks.map(task => ({ project, board, task }))));
    const assignee = personal ? userName : tasks.map(({ task }) => task.assignee)
      .find(name => includesPhrase(text, words(name)));
    const rows = tasks.filter(({ task }) => {
      if (!active(task.status) || ((assignee || personal) && (!assignee || words(task.assignee) !== words(assignee)))) return false;
      const end = task.end ? vietnamDay(Date.parse(task.end)) : NaN;
      if (overdue && !(end < today)) return false;
      if (!week) return true;
      const start = task.start ? vietnamDay(Date.parse(task.start)) : end;
      return start <= monday + 6 && (Number.isFinite(end) ? end : start) >= monday;
    }).sort((a, b) => dateOrder(a.task.end, b.task.end));
    const kind = `công việc ${overdue ? 'quá hạn' : 'chưa hoàn thành'}${week ? ' có lịch trong tuần này' : ''}${assignee ? ` của ${assignee}` : ''}`;
    return {
      summary: rows.length ? `Có ${rows.length} ${kind}.` : `Chưa ghi nhận ${kind} trong phạm vi đang xem.`,
      items: rows.map(({ project, board, task }) => ({
        key: `${project.id}/${board.id}/${task.id}`, title: task.name,
        detail: details(project.code || project.name, task.assignee, task.end && `Hạn ${formatProjectDate(task.end)}`,
          overdue && task.end ? `${today - vietnamDay(Date.parse(task.end))} ngày trễ` : null),
        href: `${projectDetailUrl(project.id)}?phan=${isProjectReportBoard(board.name) ? 'bao-cao' : 'cong-viec'}`,
      })),
    };
  }

  const risk = /\b(rui ro|nguy co)\b/.test(text);
  const delayed = overdue || /\b(cham|lech tien do|dang tre)\b/.test(text);
  if (risk || delayed) {
    const rows = scope.filter(project => (risk && project.health === 'at_risk') || (delayed && project.health === 'off_track'));
    const label = [delayed && 'lệch tiến độ', risk && 'có rủi ro'].filter(Boolean).join(' hoặc ');
    return {
      summary: rows.length ? `Có ${rows.length} dự án được đánh giá ${label}.` : `Chưa ghi nhận dự án ${label} trong phạm vi đang xem.`,
      items: rows.map(project => projectSummary(project, text)),
    };
  }

  if (namedProjects.length || /\b(tom tat|tien do|trang thai|dang thuc hien|tong quan|han chot|chu dau tu|chu du an|tong muc dau tu)\b/.test(text)) {
    const running = /\bdang thuc hien\b/.test(text) && !namedProjects.length;
    const rows = running ? scope.filter(project => project.status === 1) : scope;
    return {
      summary: rows.length ? `Có ${rows.length} ${running ? 'dự án đang thực hiện' : 'hồ sơ phù hợp'}.` : 'Chưa có hồ sơ phù hợp trong phạm vi đang xem.',
      items: rows.map(project => projectSummary(project, text)),
    };
  }

  return {
    summary: 'Bạn có thể hỏi về tiến độ, rủi ro, công việc, vướng mắc hoặc cột mốc. Để tra cứu một hồ sơ cụ thể, hãy nhập mã hoặc tên dự án.',
    items: [],
  };
}
