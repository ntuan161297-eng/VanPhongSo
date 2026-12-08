import { Spin } from 'antd';
import { projectHealth } from '../../services/projectRegistry';

export function HealthBadge({ health }: { health: string }) {
  const badge = projectHealth[health];
  return <span className={`sn-health ${badge?.className || ''}`}>{badge?.label ?? 'Chưa đánh giá'}</span>;
}

export function ProjectLoading() {
  return <div className="sn-loading"><Spin tip="Đang tải danh mục dự án" size="large"><div /></Spin></div>;
}
