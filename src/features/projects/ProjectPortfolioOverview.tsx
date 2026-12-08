import { Button, Empty } from 'antd';
import { AlertTriangle, Building2, CheckCircle2, Clock, Compass, DollarSign, TrendingUp } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ExecutiveBanner } from '../../components/common/ExecutiveBanner';
import { KPICard } from '../../components/common/KPICard';
import { formatProjectNumber, formatProjectTime, fundingGroup, getProjectRegistryStats, projectField } from '../../services/projectRegistry';
import type { RegistryProject } from '../../services/projectRegistry';
import { ProjectPortfolioMap } from './ProjectPortfolioMap';

const fundingLabels = { NSNN: 'Vốn NSNN', NGOAI_NSNN: 'Ngoài NSNN', UNKNOWN: 'Chưa phân loại' };
const fundingColors = { NSNN: '#0089c7', NGOAI_NSNN: '#f59e0b', UNKNOWN: '#9aacca' };
const fundingKeys = ['NSNN', 'NGOAI_NSNN', 'UNKNOWN'] as const;
const split = (projects: RegistryProject[]) => fundingKeys.map(key => ({ name: fundingLabels[key], count: projects.filter(project => fundingGroup(project) === key).length }))
  .filter(item => item.count > 0).map(item => `${item.count} ${item.name}`).join(' · ');

export function ProjectPortfolioOverview({ projects, updatedAt, onIssues, onMap }: {
  projects: RegistryProject[]; updatedAt: string; onIssues: () => void; onMap: () => void;
}) {
  const stats = getProjectRegistryStats(projects);
  const sectors = new Map<string, { sector: string; NSNN: number; NGOAI_NSNN: number; UNKNOWN: number; delayed: number }>();
  for (const project of projects) {
    const sector = String(projectField(project, 'Lĩnh vực') || 'Chưa phân loại lĩnh vực');
    const row = sectors.get(sector) ?? { sector, NSNN: 0, NGOAI_NSNN: 0, UNKNOWN: 0, delayed: 0 };
    row[fundingGroup(project)]++;
    if (project.health === 'off_track') row.delayed++;
    sectors.set(sector, row);
  }
  const budgets = fundingKeys.map(key => {
    const investments = projects.filter(project => fundingGroup(project) === key)
      .map(project => projectField(project, 'Tổng mức đầu tư (tỷ đồng)')).filter((value): value is number => typeof value === 'number');
    return { name: fundingLabels[key], value: investments.reduce((sum, amount) => sum + amount, 0), color: fundingColors[key] };
  }).filter(item => item.value > 0);

  return <>
    <ExecutiveBanner title={`Tổng quan ${stats.total} dự án trọng điểm tỉnh Hưng Yên`}
      summary={`Danh mục đang hiển thị ${stats.total} dự án${split(projects) ? ` gồm ${split(projects)}` : ''}. ${stats.inProgress} dự án đang triển khai, ${stats.offTrack} dự án chậm tiến độ và ${stats.atRisk} dự án có nguy cơ chậm. Có ${stats.openIssues} vướng mắc đang xử lý.`}
      updateTime={formatProjectTime(updatedAt)} actionText="Xem danh sách chậm hạn và chỉ đạo" onActionClick={onIssues}
      metrics={[
        { label: 'Tổng số dự án', value: stats.total, subValue: split(projects) },
        { label: 'Đang triển khai', value: stats.inProgress, color: '#0089c7' },
        { label: 'Chậm tiến độ', value: stats.offTrack, color: '#d64545' },
        { label: 'Nguy cơ chậm', value: stats.atRisk, color: '#d97706' },
      ]} />
    <div className="kpi-grid-6 sn-executive-kpis">
      <KPICard icon={<Building2 size={16} />} title="Tổng dự án trọng điểm" value={stats.total} subText={split(projects)} />
      <KPICard icon={<TrendingUp size={16} />} title="Đang triển khai" value={stats.inProgress} valueColor="#0089c7" />
      <KPICard icon={<AlertTriangle size={16} />} title="Chậm tiến độ" value={stats.offTrack} valueColor="#d64545" iconBg="#fff0f0" iconColor="#d64545" highlight={stats.offTrack > 0} onClick={onIssues} />
      <KPICard icon={<Clock size={16} />} title="Nguy cơ chậm" value={stats.atRisk} valueColor="#d97706" iconBg="#fff6dc" iconColor="#d97706" onClick={onIssues} />
      <KPICard icon={<DollarSign size={16} />} title="Tổng mức đầu tư" value={formatProjectNumber(stats.totalInvestment)} unit={stats.totalInvestment == null ? undefined : 'tỷ'}
        iconBg="#f2edff" iconColor="#7a44bb" subText={`${stats.knownInvestments}/${stats.total} dự án có số liệu`} />
      <KPICard icon={<CheckCircle2 size={16} />} title="Đã giải ngân / thực hiện" value={formatProjectNumber(stats.totalDisbursed)} unit={stats.totalDisbursed == null ? undefined : 'tỷ'}
        iconBg="#e7faf2" iconColor="#158365" subText={`${stats.knownDisbursements}/${stats.total} dự án có số liệu`} />
    </div>
    <section className="sn-map-section">
      <div className="sn-section-heading"><h2><Compass size={17} /> Bản đồ số các dự án trọng điểm</h2><Button type="link" onClick={onMap}>Mở rộng bản đồ</Button></div>
      <ProjectPortfolioMap projects={projects} />
    </section>
    <div className="sn-summary-charts">
      <section className="gov-card"><div className="gov-card-header"><h3>Phân bố dự án theo lĩnh vực và nguồn vốn</h3></div>
        {sectors.size ? <div className="sn-chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={[...sectors.values()]}>
          <CartesianGrid vertical={false} strokeDasharray="3 3" /><XAxis dataKey="sector" tick={{ fontSize: 11 }} />
          <YAxis allowDecimals={false} width={35} /><Tooltip /><Legend wrapperStyle={{ fontSize: 11 }} />
          {fundingKeys.map(key => <Bar key={key} dataKey={key} name={fundingLabels[key]} fill={fundingColors[key]} radius={[3, 3, 0, 0]} />)}
          <Bar dataKey="delayed" name="Chậm tiến độ" fill="#e34b54" radius={[3, 3, 0, 0]} />
        </BarChart></ResponsiveContainer></div> : <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="Không có dự án phù hợp" />}
      </section>
      <section className="gov-card"><div className="gov-card-header"><h3>Cơ cấu tổng mức đầu tư</h3><span>{stats.knownInvestments}/{stats.total} dự án có số liệu</span></div>
        {budgets.length ? <div className="sn-chart"><ResponsiveContainer width="100%" height="100%"><PieChart>
          <Pie data={budgets} dataKey="value" nameKey="name" innerRadius={36} outerRadius={64} paddingAngle={budgets.length > 1 ? 4 : 0}>
            {budgets.map(item => <Cell key={item.name} fill={item.color} />)}
          </Pie><Tooltip formatter={value => `${formatProjectNumber(Number(value))} tỷ`} /><Legend wrapperStyle={{ fontSize: 11 }} />
        </PieChart></ResponsiveContainer></div> : <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="Chưa có số liệu tổng mức đầu tư" />}
      </section>
    </div>
  </>;
}
