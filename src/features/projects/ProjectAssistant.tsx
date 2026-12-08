import { useEffect, useRef, useState } from 'react';
import { Button, Drawer, Input, Segmented } from 'antd';
import { ArrowRight, ArrowUp, CalendarDays, ClipboardList, Flag, MessageSquareText, Sparkles, TriangleAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import type { RegistryProject } from '../../services/projectRegistry';
import { answerProjectQuestion } from './projectAssistantAnswers';
import type { ProjectAnswer } from './projectAssistantAnswers';

const suggestions = [
  { icon: TriangleAlert, text: 'Dự án nào đang chậm hoặc có rủi ro?' },
  { icon: ClipboardList, text: 'Những công việc nào đang quá hạn?' },
  { icon: MessageSquareText, text: 'Tóm tắt các dự án đang thực hiện' },
  { icon: Flag, text: 'Vướng mắc nào đang mở?' },
  { icon: CalendarDays, text: 'Tuần này tôi có những việc gì?' },
  { icon: ClipboardList, text: 'Công việc nào của tôi đang quá hạn?' },
];

type Turn = { question: string; scope: string; answer: ProjectAnswer };
type Scope = 'project' | 'portfolio';

function Answer({ answer, onFollow }: { answer: ProjectAnswer; onFollow: () => void }) {
  const [visible, setVisible] = useState(6);
  return <div className="sn-assistant-answer">
    <p>{answer.summary}</p>
    {answer.items.length > 0 && <ul>{answer.items.slice(0, visible).map(item => <li key={item.key}>
      <Link to={item.href} onClick={onFollow}><span><strong>{item.title}</strong>{item.detail && <small>{item.detail}</small>}</span>
        <ArrowRight size={16} aria-hidden="true" /></Link>
    </li>)}</ul>}
    {answer.items.length > visible && <Button type="link" onClick={() => setVisible(visible + 6)}>
      Xem thêm ({answer.items.length - visible})
    </Button>}
  </div>;
}

export function ProjectAssistant({ projects, project }: { projects: RegistryProject[]; project?: RegistryProject }) {
  const { user } = useApp();
  const [open, setOpen] = useState(false);
  const [scope, setScope] = useState<Scope>(project ? 'project' : 'portfolio');
  const [question, setQuestion] = useState('');
  const [turns, setTurns] = useState<Turn[]>([]);
  const latestQuestion = useRef<HTMLDivElement>(null);
  const scopedProject = scope === 'project' ? project : undefined;
  const scopeLabel = scopedProject ? scopedProject.code || scopedProject.name : 'Toàn danh mục';

  useEffect(() => {
    if (open && turns.length) latestQuestion.current?.scrollIntoView({ block: 'start' });
  }, [open, turns.length]);

  function ask(value: string) {
    const cleaned = value.trim();
    if (!cleaned) return;
    const answer = answerProjectQuestion(cleaned, scopedProject ? [scopedProject] : projects, user.name);
    setTurns(previous => [...previous, { question: cleaned, scope: scopeLabel, answer }]);
    setQuestion('');
  }

  return <>
    <Button className="sn-assistant-trigger" icon={<Sparkles size={16} />} disabled={!projects.length} onClick={() => setOpen(true)}>Trợ lý dự án</Button>
    <Drawer open={open} onClose={() => setOpen(false)} size="min(100%, 520px)"
      rootClassName="sn-project-assistant" title={<span className="sn-assistant-title"><Sparkles size={19} /> Trợ lý dự án</span>}
      extra={turns.length > 0 && <Button size="small" type="text" onClick={() => { setTurns([]); setQuestion(''); }}>Hỏi mới</Button>}
      footer={<form className="sn-assistant-form" onSubmit={event => { event.preventDefault(); ask(question); }}>
        <Input value={question} maxLength={280} onChange={event => setQuestion(event.target.value)}
          aria-label="Câu hỏi về dự án" placeholder="Hỏi về tiến độ, vướng mắc, công việc…" />
        <Button type="primary" htmlType="submit" icon={<ArrowUp size={17} />} disabled={!question.trim()} aria-label="Gửi câu hỏi" />
      </form>}>
      <div className="sn-assistant-scope">
        <div><strong>{scopedProject ? scopedProject.name : 'Dự án trọng điểm tỉnh Hưng Yên'}</strong>
          <span>{scopedProject ? 'Tra cứu trong hồ sơ này' : `Tra cứu trên ${projects.length} hồ sơ dự án`}</span>
        </div>
        {project && <Segmented<Scope> size="small" value={scope} onChange={setScope} aria-label="Phạm vi tra cứu"
          options={[{ label: 'Hồ sơ này', value: 'project' }, { label: 'Toàn danh mục', value: 'portfolio' }]} />}
      </div>
      {turns.length === 0 && <div className="sn-assistant-suggestions">
        <h3>Câu hỏi gợi ý</h3>
        {suggestions.map(({ text, icon: Icon }) => <button type="button" key={text} onClick={() => ask(text)}>
          <Icon size={17} aria-hidden="true" /><span>{text}</span><ArrowRight size={15} aria-hidden="true" />
        </button>)}
      </div>}
      <div className="sn-assistant-conversation" role="log" aria-label="Trao đổi với trợ lý">
        {turns.map((turn, index) => <div key={index} ref={index === turns.length - 1 ? latestQuestion : undefined}>
          <div className="sn-assistant-question"><small>{turn.scope}</small><p>{turn.question}</p></div>
          <Answer answer={turn.answer} onFollow={() => setOpen(false)} />
        </div>)}
      </div>
    </Drawer>
  </>;
}
