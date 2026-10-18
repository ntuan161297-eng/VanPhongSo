import React, { useState } from 'react';
import { 
  Drawer, 
  Tabs, 
  Descriptions, 
  Tag, 
  Progress, 
  Timeline, 
  Alert, 
  Space, 
  Table, 
  Button, 
  Row,
  Col,
  Tooltip,
  Collapse,
  Segmented,
  Card
} from 'antd';
import { 
  Building2, 
  MapPin, 
  FileText, 
  AlertTriangle, 
  DollarSign, 
  Navigation,
  CheckCircle2,
  Clock,
  Layers,
  FileCheck,
  Hammer,
  Send,
  ShieldAlert,
  Plus,
  Edit,
  Trash2,
  ChevronRight,
  Check,
  Info,
  Landmark,
  Coins,
  Scale,
  Sparkles,
  Award,
  ScrollText,
  BadgeAlert
} from 'lucide-react';
import { ProjectItem, ProcedureItem } from '../../types';
import { StatusBadge } from '../../components/common/StatusBadge';
import { ExpediteModal } from '../../components/projects/ExpediteModal';

interface ProjectDetailDrawerProps {
  project: ProjectItem | null;
  open: boolean;
  onClose: () => void;
}

export const ProjectDetailDrawer: React.FC<ProjectDetailDrawerProps> = ({
  project,
  open,
  onClose
}) => {
  const [expediteModalOpen, setExpediteModalOpen] = useState(false);
  const [expandedProcs, setExpandedProcs] = useState<string[]>(['proc-1', 'proc-4']);
  const [stageViewMode, setStageViewMode] = useState<string>('ALL');

  if (!project) return null;

  const sectorLabels: Record<string, string> = {
    GIAO_THONG: 'Hạ tầng Giao thông',
    XAY_DUNG_DAN_DUNG: 'Xây dựng Dân dụng & Công nghiệp',
    NONG_NGHIEP: 'Nông nghiệp & Thủy lợi'
  };

  const capitalLabels: Record<string, string> = {
    NSNN: 'Vốn Ngân sách Nhà nước (NSNN)',
    NGOAI_NSNN: 'Ngoài Ngân sách (Vốn Doanh nghiệp / FDI)'
  };

  const stageLabels: Record<string, string> = {
    THU_TUC_DAU_TU: 'Thủ tục đầu tư',
    GIAI_PHONG_MAT_BANG: 'Giải phóng mặt bằng',
    THI_CONG_XAY_DUNG: 'Thi công xây dựng',
    HOAN_THANH: 'Hoàn thành đưa vào vận hành'
  };

  // Cây thủ tục mẫu chuẩn 100% Ảnh 1
  const defaultProcedures: ProcedureItem[] = [
    {
      id: 'proc-1',
      order: 1,
      name: 'Thủ tục 1: Các thủ tục về đầu tư, doanh nghiệp, góp vốn',
      status: 'HOAN_THANH_DUNG_HAN',
      statusLabel: 'Đã hoàn thành đúng hạn',
      deadline: '31/08/2027',
      completedDate: '27/07/2026',
      taskCount: 2,
      leadDept: project.investor || 'Công ty TNHH MTV Nông nghiệp Organic Quế Lâm Lam Hồng',
      coDepts: ['Sở Tài chính'],
      directDocsCount: 0,
      updatedTaskCount: 2,
      completedTaskCount: 2,
      tasks: [
        { id: 't1-1', name: 'Chấp thuận chủ trương đầu tư dự án', status: 'HOAN_THANH', deadline: '15/06/2026', completedDate: '10/06/2026', leadDept: project.investor, coDepts: ['Sở KH&ĐT'] },
        { id: 't1-2', name: 'Đăng ký doanh nghiệp dự án và góp vốn điều lệ', status: 'HOAN_THANH', deadline: '31/08/2027', completedDate: '27/07/2026', leadDept: project.investor, coDepts: ['Sở Tài chính'] }
      ]
    },
    {
      id: 'proc-2',
      order: 2,
      name: 'Thủ tục 2: Quy hoạch, khảo sát, chuẩn bị dự án',
      status: 'HOAN_THANH_DUNG_HAN',
      statusLabel: 'Đã hoàn thành đúng hạn',
      deadline: '15/06/2027',
      completedDate: '11/07/2026',
      taskCount: 5,
      leadDept: project.investor || 'Công ty TNHH MTV Nông nghiệp Organic Quế Lâm Lam Hồng',
      coDepts: ['Sở Xây dựng', 'Sở Tài chính'],
      directDocsCount: 0,
      updatedTaskCount: 5,
      completedTaskCount: 5,
      tasks: [
        { id: 't2-1', name: 'Khảo sát địa hình, địa chất công trình', status: 'HOAN_THANH', deadline: '10/04/2026', completedDate: '08/04/2026', leadDept: project.investor, coDepts: ['Sở Xây dựng'] },
        { id: 't2-2', name: 'Lập và phê duyệt đồ án quy hoạch chi tiết 1/500', status: 'HOAN_THANH', deadline: '25/05/2026', completedDate: '20/05/2026', leadDept: project.investor, coDepts: ['Sở Xây dựng'] },
        { id: 't2-3', name: 'Thẩm định Báo cáo nghiên cứu khả thi đầu tư xây dựng', status: 'HOAN_THANH', deadline: '15/06/2026', completedDate: '12/06/2026', leadDept: project.investor, coDepts: ['Sở Xây dựng'] },
        { id: 't2-4', name: 'Lấy ý kiến cộng đồng dân cư nơi thực hiện dự án', status: 'HOAN_THANH', deadline: '30/06/2026', completedDate: '28/06/2026', leadDept: project.investor, coDepts: ['UBND huyện'] },
        { id: 't2-5', name: 'Phê duyệt dự án đầu tư xây dựng', status: 'HOAN_THANH', deadline: '15/06/2027', completedDate: '11/07/2026', leadDept: project.investor, coDepts: ['Sở KH&ĐT'] }
      ]
    },
    {
      id: 'proc-3',
      order: 3,
      name: 'Thủ tục 3: Môi trường, rừng, tài nguyên',
      status: 'HOAN_THANH_DUNG_HAN',
      statusLabel: 'Đã hoàn thành đúng hạn',
      deadline: '30/04/2027',
      completedDate: '12/07/2026',
      taskCount: 1,
      leadDept: project.investor || 'Công ty TNHH MTV Nông nghiệp Organic Quế Lâm Lam Hồng',
      coDepts: ['Sở Nông nghiệp và Môi trường', 'Sở Tài chính'],
      directDocsCount: 0,
      updatedTaskCount: 1,
      completedTaskCount: 1,
      tasks: [
        { id: 't3-1', name: 'Thẩm định và phê duyệt Báo cáo đánh giá tác động môi trường (ĐTM)', status: 'HOAN_THANH', deadline: '30/04/2027', completedDate: '12/07/2026', leadDept: project.investor, coDepts: ['Sở TN&MT'] }
      ]
    },
    {
      id: 'proc-4',
      order: 4,
      name: 'Thủ tục 4: Đất đai, GPMB, mặt bằng',
      status: project.status === 'CHAM_TIEN_DO' ? 'CHAM_TIEN_DO' : 'CON_HAN',
      statusLabel: project.status === 'CHAM_TIEN_DO' ? 'Chậm tiến độ' : 'Còn hạn',
      deadline: '31/10/2027',
      taskCount: 5,
      leadDept: project.investor || 'Công ty TNHH MTV Nông nghiệp Organic Quế Lâm Lam Hồng',
      coDepts: ['Sở Nông nghiệp và Môi trường', 'Sở Tài chính', `UBND Xã ${project.district}`],
      directDocsCount: 0,
      updatedTaskCount: 1,
      completedTaskCount: 1,
      tasks: [
        { id: 't4-1', name: 'Thông báo thu hồi đất phục vụ dự án', status: 'HOAN_THANH', deadline: '15/08/2026', completedDate: '10/08/2026', leadDept: project.investor, coDepts: ['UBND huyện'] },
        { id: 't4-2', name: 'Hoàn thành hồ sơ, thủ tục thu hồi đất, bồi thường, hỗ trợ, tái định cư/GPMB (nếu Nhà nước thu hồi đất)', status: project.status === 'CHAM_TIEN_DO' ? 'CHAM_TIEN_DO' : 'CON_HAN', deadline: '05/10/2026', leadDept: project.investor, coDepts: ['UBND huyện'] },
        { id: 't4-3', name: 'Kiểm kê hiện trạng đất đai và tài sản trên đất', status: 'CON_HAN', deadline: '15/11/2026', leadDept: project.investor, coDepts: ['UBND huyện'] },
        { id: 't4-4', name: 'Lập và niêm yết công khai phương án bồi thường, hỗ trợ', status: 'CON_HAN', deadline: '30/12/2026', leadDept: project.investor, coDepts: ['UBND huyện'] },
        { id: 't4-5', name: 'Chi trả tiền bồi thường và bàn giao mốc giới mặt bằng sạch', status: 'CON_HAN', deadline: '31/10/2027', leadDept: project.investor, coDepts: ['UBND huyện'] }
      ]
    },
    {
      id: 'proc-5',
      order: 5,
      name: 'Thủ tục 5: Thiết kế, xây dựng, PCCC, đấu nối',
      status: 'CON_HAN',
      statusLabel: 'Còn hạn',
      deadline: '30/11/2027',
      taskCount: 6,
      leadDept: project.investor || 'Công ty TNHH MTV Nông nghiệp Organic Quế Lâm Lam Hồng',
      coDepts: ['Sở Tài chính', 'Sở Xây dựng'],
      directDocsCount: 0,
      updatedTaskCount: 1,
      completedTaskCount: 1,
      tasks: [
        { id: 't5-1', name: 'Khảo sát lập thiết kế bản vẽ thi công', status: 'HOAN_THANH', deadline: '10/09/2026', completedDate: '05/09/2026', leadDept: project.investor, coDepts: ['Sở Xây dựng'] },
        { id: 't5-2', name: 'Thẩm duyệt thiết kế phòng cháy chữa cháy (PCCC)', status: 'CON_HAN', deadline: '15/12/2026', leadDept: project.investor, coDepts: ['Công an tỉnh'] },
        { id: 't5-3', name: 'Thỏa thuận đấu nối hạ tầng giao thông và cấp thoát nước', status: 'CON_HAN', deadline: '20/01/2027', leadDept: project.investor, coDepts: ['Sở GTVT'] },
        { id: 't5-4', name: 'Thẩm định hồ sơ thiết kế kỹ thuật / bản vẽ thi công', status: 'CON_HAN', deadline: '15/03/2027', leadDept: project.investor, coDepts: ['Sở Xây dựng'] },
        { id: 't5-5', name: 'Cấp Giấy phép xây dựng công trình', status: 'CON_HAN', deadline: '30/05/2027', leadDept: project.investor, coDepts: ['Sở Xây dựng'] },
        { id: 't5-6', name: 'Lựa chọn nhà thầu thi công xây dựng', status: 'CON_HAN', deadline: '30/11/2027', leadDept: project.investor, coDepts: ['Sở KH&ĐT'] }
      ]
    }
  ];

  const procedureList: ProcedureItem[] = (project.procedureStage?.procedures && project.procedureStage.procedures.length > 0)
    ? project.procedureStage.procedures
    : defaultProcedures;

  const totalProcs = procedureList.length;
  const updatedProcs = procedureList.filter(p => p.updatedTaskCount > 0).length;
  const completedProcs = procedureList.filter(p => p.status === 'HOAN_THANH_DUNG_HAN').length;

  const toggleExpandProc = (procId: string) => {
    setExpandedProcs(prev => 
      prev.includes(procId) ? prev.filter(id => id !== procId) : [...prev, procId]
    );
  };

  // Render chi tiết từng giai đoạn
  const renderStageProcedure = () => (
    <div style={{ marginBottom: 24 }}>
      <div style={{
        background: '#f8fafc',
        border: '1px solid #e2e8f0',
        borderRadius: 8,
        padding: '10px 14px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 12
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontWeight: 800, fontSize: 13.5, color: '#0f172a' }}>
            Giai đoạn 1: Thủ tục chuẩn bị đầu tư
          </span>
          <Tag color={project.currentStage === 'THU_TUC_DAU_TU' ? 'purple' : 'default'} style={{ fontWeight: 700, borderRadius: 4, margin: 0 }}>
            {project.currentStage === 'THU_TUC_DAU_TU' ? 'Đang thực hiện' : 'Đã hoàn thành'}
          </Tag>
          <Tag color={project.status === 'CHAM_TIEN_DO' && project.currentStage === 'THU_TUC_DAU_TU' ? 'red' : 'green'} style={{ borderRadius: 4, margin: 0 }}>
            {project.status === 'CHAM_TIEN_DO' && project.currentStage === 'THU_TUC_DAU_TU' ? 'Chậm tiến độ' : 'Đạt yêu cầu'}
          </Tag>
        </div>
        <div style={{ fontSize: 12, color: '#64748b' }}>
          {procedureList.filter(p => p.status === 'HOAN_THANH_DUNG_HAN').length}/{procedureList.length} thủ tục hoàn tất
        </div>
      </div>

      {/* Cây danh sách thủ tục */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {procedureList.map((proc) => {
          const isExpanded = expandedProcs.includes(proc.id);
          const isCompleted = proc.status === 'HOAN_THANH_DUNG_HAN';
          const isDelayed = proc.status === 'CHAM_TIEN_DO';

          return (
            <div 
              key={proc.id}
              style={{
                border: '1px solid #e2e8f0',
                borderLeft: `4px solid ${isCompleted ? '#10b981' : isDelayed ? '#ef4444' : '#0284c7'}`,
                borderRadius: 6,
                background: '#ffffff',
                boxShadow: '0 1px 3px rgba(0,0,0,0.03)',
                overflow: 'hidden'
              }}
            >
              <div style={{
                padding: '9px 12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 8,
                borderBottom: '1px solid #f8fafc'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 280 }}>
                  <button 
                    onClick={() => toggleExpandProc(proc.id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: 2,
                      display: 'flex',
                      alignItems: 'center',
                      color: '#64748b'
                    }}
                  >
                    <ChevronRight 
                      size={15} 
                      style={{ 
                        transform: isExpanded ? 'rotate(90deg)' : 'none', 
                        transition: 'transform 0.2s ease' 
                      }} 
                    />
                  </button>
                  <span style={{ fontWeight: 700, fontSize: 12.5, color: '#0f172a' }}>
                    {proc.name}
                  </span>
                  <Tag color={isCompleted ? 'success' : isDelayed ? 'error' : 'default'} style={{ margin: 0, fontSize: 11 }}>
                    {proc.statusLabel}
                  </Tag>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Tag color="cyan" style={{ margin: 0, fontSize: 10.5 }}>
                    {proc.completedTaskCount}/{proc.taskCount} việc hoàn thành
                  </Tag>
                </div>
              </div>

              <div style={{ padding: '4px 12px 8px 36px', fontSize: 11.5, color: '#475569' }}>
                Hạn: <strong>{proc.deadline}</strong> · Chủ trì: <strong>{proc.leadDept}</strong> · Phối hợp: {proc.coDepts.join(', ')}
              </div>

              {isExpanded && proc.tasks && proc.tasks.length > 0 && (
                <div style={{ background: '#f8fafc', padding: '6px 12px 8px 36px', borderTop: '1px solid #f1f5f9' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                    {proc.tasks.map((task, tIdx) => (
                      <div 
                        key={task.id}
                        style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'space-between',
                          background: '#ffffff',
                          padding: '5px 8px',
                          borderRadius: 4,
                          border: '1px solid #e2e8f0',
                          fontSize: 11.5
                        }}
                      >
                        <div>
                          <span style={{ color: '#64748b', marginRight: 6 }}>{tIdx + 1}.</span>
                          <span style={{ fontWeight: 600, color: '#1e293b' }}>{task.name}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span style={{ fontSize: 11, color: '#64748b' }}>Hạn: {task.deadline}</span>
                          <Tag 
                            color={task.status === 'HOAN_THANH' ? 'success' : task.status === 'CHAM_TIEN_DO' ? 'error' : 'processing'}
                            style={{ margin: 0, fontSize: 10 }}
                          >
                            {task.status === 'HOAN_THANH' ? 'Hoàn thành' : task.status === 'CHAM_TIEN_DO' ? 'Chậm' : 'Đang làm'}
                          </Tag>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  // Render chi tiết giai đoạn Giải phóng mặt bằng (Diện tích đất 3 loại + Quá trình 4 bước)
  const renderStageGPMB = () => {
    const gpmb = project.landClearanceStage;
    const landTypes = gpmb?.landTypeDetail || { agriculturalLand: 0, residentialLand: 0, publicLand: 0 };
    const gpmbSteps = gpmb?.steps || [
      { stepOrder: 1, name: 'Bước 1: Kiểm đếm, xác định nguồn gốc đất', completedQuantity: '100% diện tích', percent: 100, status: 'HOAN_THANH' as const, note: 'Đã hoàn thành kiểm đếm' },
      { stepOrder: 2, name: 'Bước 2: Lập phương án bồi thường hỗ trợ', completedQuantity: 'Đã phê duyệt PA', percent: 90, status: 'HOAN_THANH' as const, note: 'HĐ Bồi thường đã thẩm định' },
      { stepOrder: 3, name: 'Bước 3: Chi trả tiền bồi thường đền bù', completedQuantity: `${gpmb?.compensationPlan?.paidAmount || 0} tỷ`, percent: gpmb?.compensationPlan?.paidPercent || 85, status: 'DANG_THUC_HIEN' as const, note: 'Đang chi trả cho người dân' },
      { stepOrder: 4, name: 'Bước 4: Cưỡng chế thu hồi đất (nếu có)', completedQuantity: 'Không phải cưỡng chế', percent: 100, status: 'KHONG_AP_DUNG' as const, note: 'Các hộ dân cơ bản đồng thuận' }
    ];

    return (
      <div style={{ marginBottom: 24 }}>
        <div style={{
          background: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: 8,
          padding: '10px 14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 14
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontWeight: 800, fontSize: 13.5, color: '#0f172a' }}>
              Giai đoạn 2: Giải phóng mặt bằng
            </span>
            <Tag color={project.currentStage === 'GIAI_PHONG_MAT_BANG' ? 'orange' : (project.currentStage === 'THU_TUC_DAU_TU' ? 'default' : 'green')} style={{ fontWeight: 700, borderRadius: 4, margin: 0 }}>
              {project.currentStage === 'GIAI_PHONG_MAT_BANG' ? 'Đang thực hiện' : (project.currentStage === 'THU_TUC_DAU_TU' ? 'Chưa khởi động' : 'Đã hoàn thành')}
            </Tag>
            <Tag color={project.status === 'CHAM_TIEN_DO' && project.currentStage === 'GIAI_PHONG_MAT_BANG' ? 'red' : 'green'} style={{ borderRadius: 4, margin: 0 }}>
              {project.status === 'CHAM_TIEN_DO' && project.currentStage === 'GIAI_PHONG_MAT_BANG' ? 'Chậm tiến độ' : 'Đúng tiến độ'}
            </Tag>
          </div>
          <span style={{ fontSize: 12, color: '#64748b' }}>
            Bàn giao sạch: <strong>{gpmb?.handedOverArea || 0} / {gpmb?.totalArea || project.landArea || 0} ha</strong> ({gpmb?.handedOverPercent || project.landClearanceProgress}%)
          </span>
        </div>

        {/* Bổ sung chi tiết diện tích đất GPMB: Đất nông nghiệp, Đất ở, Đất công điền */}
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: '#334155', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
            <Layers size={14} color="#0284c7" /> Chi tiết diện tích đất thu hồi giải phóng mặt bằng:
          </div>
          <Row gutter={10}>
            <Col span={8}>
              <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', padding: '10px 12px', borderRadius: 6 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: '#166534' }}>🌱 ĐẤT NÔNG NGHIỆP</div>
                <div style={{ fontSize: 18, fontWeight: 800, color: '#15803d', marginTop: 2 }}>
                  {landTypes.agriculturalLand.toLocaleString('vi-VN')} ha
                </div>
                <div style={{ fontSize: 10.5, color: '#166534' }}>Đất lúa, cây hoa màu, thủy sản</div>
              </div>
            </Col>
            <Col span={8}>
              <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', padding: '10px 12px', borderRadius: 6 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: '#1e40af' }}>🏡 ĐẤT Ở (THỔ CƯ)</div>
                <div style={{ fontSize: 18, fontWeight: 800, color: '#1d4ed8', marginTop: 2 }}>
                  {landTypes.residentialLand.toLocaleString('vi-VN')} ha
                </div>
                <div style={{ fontSize: 10.5, color: '#1e40af' }}>Bố trí tái định cư theo quy định</div>
              </div>
            </Col>
            <Col span={8}>
              <div style={{ background: '#faf5ff', border: '1px solid #e9d5ff', padding: '10px 12px', borderRadius: 6 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: '#6b21a8' }}>🏛️ ĐẤT CÔNG ĐIỀN</div>
                <div style={{ fontSize: 18, fontWeight: 800, color: '#7e22ce', marginTop: 2 }}>
                  {landTypes.publicLand.toLocaleString('vi-VN')} ha
                </div>
                <div style={{ fontSize: 10.5, color: '#6b21a8' }}>Đất công ích, giao thông thủy lợi</div>
              </div>
            </Col>
          </Row>
        </div>

        {/* Bổ sung Quá trình GPMB 4 bước: Kiểm đếm -> Lập phương án -> Chi trả -> Cưỡng chế */}
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: '#334155', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
            <Clock size={14} color="#d97706" /> Quá trình thực hiện GPMB (4 bước quy trình):
          </div>
          <Table
            dataSource={gpmbSteps}
            columns={[
              {
                title: 'Bước thực hiện',
                dataIndex: 'name',
                key: 'name',
                render: (name: string, r: any) => (
                  <div>
                    <strong style={{ color: '#0f172a', fontSize: 12 }}>{name}</strong>
                    {r.note && <div style={{ fontSize: 11, color: '#64748b' }}>{r.note}</div>}
                  </div>
                )
              },
              {
                title: 'Khối lượng hoàn thành',
                dataIndex: 'completedQuantity',
                key: 'completedQuantity',
                width: 170,
                render: (v: string) => <strong style={{ color: '#0369a1', fontSize: 12 }}>{v}</strong>
              },
              {
                title: 'Tỷ lệ %',
                dataIndex: 'percent',
                key: 'percent',
                width: 130,
                render: (pct: number, r: any) => (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Progress 
                      percent={pct} 
                      size="small" 
                      strokeColor={r.status === 'CHAM_TIEN_DO' ? '#ef4444' : pct >= 100 ? '#10b981' : '#f59e0b'}
                      style={{ margin: 0, flex: 1 }}
                    />
                  </div>
                )
              },
              {
                title: 'Trạng thái',
                dataIndex: 'status',
                key: 'status',
                width: 120,
                align: 'center' as const,
                render: (st: string) => {
                  if (st === 'HOAN_THANH') return <Tag color="success">Đã hoàn thành</Tag>;
                  if (st === 'DANG_THUC_HIEN') return <Tag color="warning">Đang thực hiện</Tag>;
                  if (st === 'CHAM_TIEN_DO') return <Tag color="error">Chậm tiến độ</Tag>;
                  if (st === 'KHONG_AP_DUNG') return <Tag color="default">Không cưỡng chế</Tag>;
                  return <Tag color="default">Chưa làm</Tag>;
                }
              }
            ]}
            rowKey="stepOrder"
            pagination={false}
            size="small"
            bordered
          />
        </div>

        {/* Thông số hộ dân, chi trả & ghi chú khó khăn */}
        <Descriptions bordered size="small" column={2}>
          <Descriptions.Item label="Tổng kinh phí đền bù">
            <strong style={{ color: '#0369a1' }}>{gpmb?.compensationPlan?.totalAmount || 0} tỷ VNĐ</strong>
          </Descriptions.Item>
          <Descriptions.Item label="Đã chi trả đền bù">
            <strong style={{ color: '#16a34a' }}>{gpmb?.compensationPlan?.paidAmount || 0} tỷ ({gpmb?.compensationPlan?.paidPercent || 0}%)</strong>
          </Descriptions.Item>
          <Descriptions.Item label="Số hộ đã nhận tiền">
            {gpmb?.compensationPlan?.paidHouseholds || 0} / {gpmb?.compensationPlan?.totalHouseholds || 0} hộ dân
          </Descriptions.Item>
          <Descriptions.Item label="Tái định cư">
            {gpmb?.compensationPlan?.resettlementArrangement || 'Bố trí tại các khu dân cư nông thôn mới'}
          </Descriptions.Item>
          <Descriptions.Item label="Vướng mắc mặt bằng" span={2}>
            <span style={{ color: project.status === 'CHAM_TIEN_DO' ? '#dc2626' : '#475569' }}>
              {gpmb?.clearanceNotes || project.landClearanceNote || 'Không có vướng mắc lớn.'}
            </span>
          </Descriptions.Item>
        </Descriptions>
      </div>
    );
  };

  // Render chi tiết giai đoạn Thi công xây dựng (Tiến độ & Bổ sung giải ngân các hạng mục công trình)
  const renderStageConstruction = () => {
    const constr = project.constructionStage;
    const items = constr?.items || [];

    return (
      <div style={{ marginBottom: 24 }}>
        <div style={{
          background: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: 8,
          padding: '10px 14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 14
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontWeight: 800, fontSize: 13.5, color: '#0f172a' }}>
              Giai đoạn 3: Thi công xây dựng công trình
            </span>
            <Tag color={project.currentStage === 'THI_CONG_XAY_DUNG' ? 'blue' : (project.currentStage === 'HOAN_THANH' ? 'green' : 'default')} style={{ fontWeight: 700, borderRadius: 4, margin: 0 }}>
              {project.currentStage === 'THI_CONG_XAY_DUNG' ? 'Đang thi công' : (project.currentStage === 'HOAN_THANH' ? 'Đã hoàn thành' : 'Chưa khởi công')}
            </Tag>
            <Tag color={project.status === 'CHAM_TIEN_DO' && project.currentStage === 'THI_CONG_XAY_DUNG' ? 'red' : 'green'} style={{ borderRadius: 4, margin: 0 }}>
              {project.status === 'CHAM_TIEN_DO' && project.currentStage === 'THI_CONG_XAY_DUNG' ? 'Chậm tiến độ' : 'Đúng kế hoạch'}
            </Tag>
          </div>
          <span style={{ fontSize: 12, color: '#64748b' }}>
            Tiến độ thi công: <strong style={{ color: '#0284c7' }}>{constr?.constructionProgress || project.progress}%</strong>
          </span>
        </div>

        <div style={{ background: '#f8fafc', padding: 12, borderRadius: 8, border: '1px solid #e2e8f0', marginBottom: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
            <span style={{ fontWeight: 700, fontSize: 12.5, color: '#0f172a' }}>Tiến độ thi công thực tế</span>
            <strong style={{ color: project.status === 'CHAM_TIEN_DO' ? '#ef4444' : '#0284c7' }}>
              {constr?.constructionProgress || project.progress}%
            </strong>
          </div>
          <Progress 
            percent={constr?.constructionProgress || project.progress} 
            strokeColor={project.status === 'CHAM_TIEN_DO' ? '#ef4444' : '#0284c7'} 
          />
        </div>

        {/* Bổ sung giải ngân các hạng mục công trình */}
        <div style={{ marginBottom: 12, fontWeight: 700, fontSize: 13, color: '#0f172a', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span>Tiến độ thi công & Giải ngân chi tiết theo từng hạng mục công trình:</span>
          <span style={{ fontSize: 11.5, color: '#64748b', fontWeight: 500 }}>Đơn vị tính: Tỷ VNĐ</span>
        </div>

        <Table
          dataSource={items}
          columns={[
            {
              title: 'STT',
              key: 'stt',
              width: 45,
              align: 'center' as const,
              render: (_: any, __: any, idx: number) => idx + 1
            },
            {
              title: 'Hạng mục / Gói thầu',
              dataIndex: 'name',
              key: 'name',
              render: (t: string, r: any) => (
                <div>
                  <strong style={{ color: '#0f172a', fontSize: 12 }}>{t}</strong>
                  <div style={{ fontSize: 11, color: '#64748b' }}>Nhà thầu: {r.contractor}</div>
                </div>
              )
            },
            {
              title: 'Kế hoạch vốn',
              dataIndex: 'allocatedCapital',
              key: 'allocatedCapital',
              width: 100,
              align: 'right' as const,
              render: (v: number) => <span style={{ fontSize: 12, fontWeight: 600 }}>{v ? `${v.toLocaleString('vi-VN')} tỷ` : '-'}</span>
            },
            {
              title: 'Đã giải ngân',
              dataIndex: 'disbursedCapital',
              key: 'disbursedCapital',
              width: 105,
              align: 'right' as const,
              render: (v: number) => <span style={{ fontSize: 12, fontWeight: 700, color: '#16a34a' }}>{v ? `${v.toLocaleString('vi-VN')} tỷ` : '-'}</span>
            },
            {
              title: 'Tỷ lệ GN',
              dataIndex: 'disbursementRate',
              key: 'disbursementRate',
              width: 85,
              align: 'center' as const,
              render: (rate: number) => rate ? <Tag color={rate >= 80 ? 'green' : rate >= 50 ? 'blue' : 'orange'} style={{ margin: 0 }}>{rate}%</Tag> : '-'
            },
            {
              title: 'Tiến độ TT',
              dataIndex: 'actualProgress',
              key: 'actualProgress',
              width: 85,
              align: 'center' as const,
              render: (v: number, r: any) => (
                <strong style={{ color: r.status === 'CHAM_TIEN_DO' ? '#ef4444' : '#0284c7', fontSize: 12 }}>
                  {v}%
                </strong>
              )
            },
            {
              title: 'Trạng thái',
              dataIndex: 'status',
              key: 'status',
              width: 115,
              render: (s: string) => {
                if (s === 'CHAM_TIEN_DO') return <Tag color="error">Chậm tiến độ</Tag>;
                if (s === 'HOAN_THANH') return <Tag color="success">Hoàn thành</Tag>;
                return <Tag color="processing">Đúng tiến độ</Tag>;
              }
            }
          ]}
          rowKey="id"
          pagination={false}
          size="small"
          bordered
        />
      </div>
    );
  };

  // Render chi tiết giai đoạn Hoàn thành, Nghiệm thu & Quyết toán theo các gói thầu, hợp đồng
  const renderStageSettlement = () => {
    const settl = project.settlementStage;
    const contracts = settl?.contractSettlements || [];

    return (
      <div style={{ marginBottom: 20 }}>
        <div style={{
          background: project.currentStage === 'HOAN_THANH' ? '#f0fdf4' : '#f8fafc',
          border: `1px solid ${project.currentStage === 'HOAN_THANH' ? '#bbf7d0' : '#e2e8f0'}`,
          borderRadius: 8,
          padding: '10px 14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 14
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Award size={18} color={project.currentStage === 'HOAN_THANH' ? '#16a34a' : '#0284c7'} />
            <span style={{ fontWeight: 800, fontSize: 13.5, color: '#0f172a' }}>
              Giai đoạn 4: Nghiệm thu đưa vào vận hành & Quyết toán dự án
            </span>
            <Tag color={project.currentStage === 'HOAN_THANH' ? 'success' : 'default'} style={{ fontWeight: 700, borderRadius: 4, margin: 0 }}>
              {project.currentStage === 'HOAN_THANH' ? 'Đã hoàn thành' : 'Đang triển khai'}
            </Tag>
          </div>
          <span style={{ fontSize: 12, color: '#64748b' }}>
            Quyết toán duyệt: <strong style={{ color: '#16a34a' }}>{settl?.approvedSettlementValue || project.disbursedAmount} / {settl?.totalInvestmentSettlement || project.totalInvestment} tỷ VNĐ</strong>
          </span>
        </div>

        {/* Bảng nghiệm thu quyết toán theo các gói thầu, hợp đồng */}
        <div style={{ marginBottom: 10, fontWeight: 700, fontSize: 13, color: '#0f172a' }}>
          Tình hình nghiệm thu và quyết toán theo từng gói thầu, hợp đồng:
        </div>

        <Table
          dataSource={contracts}
          columns={[
            {
              title: 'STT',
              key: 'stt',
              width: 45,
              align: 'center' as const,
              render: (_: any, __: any, idx: number) => idx + 1
            },
            {
              title: 'Gói thầu / Hợp đồng',
              dataIndex: 'contractName',
              key: 'contractName',
              render: (t: string, r: any) => (
                <div>
                  <strong style={{ color: '#0f172a', fontSize: 12 }}>{t}</strong>
                  <div style={{ fontSize: 11, color: '#64748b' }}>Nhà thầu: {r.contractor}</div>
                </div>
              )
            },
            {
              title: 'Giá trị HĐ',
              dataIndex: 'contractValue',
              key: 'contractValue',
              width: 100,
              align: 'right' as const,
              render: (v: number) => <span style={{ fontSize: 12 }}>{v ? `${v.toLocaleString('vi-VN')} tỷ` : '-'}</span>
            },
            {
              title: 'Nghiệm thu',
              dataIndex: 'acceptedValue',
              key: 'acceptedValue',
              width: 105,
              align: 'right' as const,
              render: (v: number) => <span style={{ fontSize: 12, color: '#0369a1', fontWeight: 600 }}>{v ? `${v.toLocaleString('vi-VN')} tỷ` : '-'}</span>
            },
            {
              title: 'Quyết toán',
              dataIndex: 'settlementValue',
              key: 'settlementValue',
              width: 105,
              align: 'right' as const,
              render: (v: number) => <strong style={{ fontSize: 12, color: '#16a34a' }}>{v ? `${v.toLocaleString('vi-VN')} tỷ` : '-'}</strong>
            },
            {
              title: 'Trạng thái',
              dataIndex: 'settlementStatus',
              key: 'settlementStatus',
              width: 135,
              render: (s: string) => {
                if (s === 'DA_QUYET_TOAN') return <Tag color="success">Đã quyết toán</Tag>;
                if (s === 'DANG_QUYET_TOAN') return <Tag color="processing">Đang thẩm định QT</Tag>;
                if (s === 'DA_NGHIEM_THU') return <Tag color="cyan">Đã nghiệm thu</Tag>;
                if (s === 'DANG_NGHIEM_THU') return <Tag color="orange">Đang nghiệm thu</Tag>;
                return <Tag color="default">Đang thực hiện</Tag>;
              }
            }
          ]}
          rowKey="id"
          pagination={false}
          size="small"
          bordered
        />

        <div style={{ marginTop: 12, background: '#f8fafc', padding: 10, borderRadius: 6, border: '1px solid #e2e8f0', fontSize: 12, color: '#475569' }}>
          <strong>Kết luận nghiệm thu:</strong> {settl?.acceptanceNotes || 'Hồ sơ pháp lý, chất lượng hạng mục và báo cáo kiểm toán đầy đủ theo quy định.'}
        </div>
      </div>
    );
  };

  // Render toàn bộ hoặc từng giai đoạn tùy người dùng chọn
  const renderMultiStageContent = () => {
    return (
      <div>
        {/* Thanh chuyển chế độ xem: Toàn bộ 4 giai đoạn hoặc từng giai đoạn */}
        <div style={{ marginBottom: 16 }}>
          <Segmented
            value={stageViewMode}
            onChange={(val) => setStageViewMode(val as string)}
            block
            options={[
              { label: '✨ Xem toàn bộ 4 giai đoạn', value: 'ALL' },
              { label: '1. Thủ tục đầu tư', value: 'THU_TUC_DAU_TU' },
              { label: '2. Giải phóng mặt bằng', value: 'GIAI_PHONG_MAT_BANG' },
              { label: '3. Thi công xây dựng', value: 'THI_CONG_XAY_DUNG' },
              { label: '4. Nghiệm thu quyết toán', value: 'HOAN_THANH' }
            ]}
          />
        </div>

        {stageViewMode === 'ALL' && (
          <div>
            {renderStageProcedure()}
            {renderStageGPMB()}
            {renderStageConstruction()}
            {renderStageSettlement()}
          </div>
        )}

        {stageViewMode === 'THU_TUC_DAU_TU' && renderStageProcedure()}
        {stageViewMode === 'GIAI_PHONG_MAT_BANG' && renderStageGPMB()}
        {stageViewMode === 'THI_CONG_XAY_DUNG' && renderStageConstruction()}
        {stageViewMode === 'HOAN_THANH' && renderStageSettlement()}
      </div>
    );
  };

  const tabItems = [
    // Tab 1. Thông tin chung
    {
      key: 'info',
      label: '1. Thông tin chung & Đánh giá',
      children: (
        <div>
          <Descriptions bordered size="small" column={2} style={{ marginBottom: 16 }}>
            <Descriptions.Item label="Mã dự án" span={1}>
              <strong style={{ color: '#0369a1' }}>{project.code}</strong>
            </Descriptions.Item>
            <Descriptions.Item label="Trạng thái" span={1}>
              <StatusBadge status={project.status} />
            </Descriptions.Item>
            <Descriptions.Item label="Tên dự án" span={2}>
              <span style={{ fontWeight: 700, fontSize: 13.5, color: '#0f172a' }}>{project.name}</span>
            </Descriptions.Item>
            <Descriptions.Item label="Giai đoạn hiện tại" span={1}>
              <Tag color="purple" style={{ fontWeight: 700 }}>
                {stageLabels[project.currentStage]}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="Lĩnh vực" span={1}>
              <Tag color="blue">{sectorLabels[project.sector]}</Tag>
            </Descriptions.Item>
            <Descriptions.Item label="Nguồn vốn đầu tư" span={2}>
              <Tag color={project.capitalSource === 'NSNN' ? 'cyan' : 'gold'} style={{ fontWeight: 600 }}>
                {capitalLabels[project.capitalSource]}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="Chủ đầu tư / Nhà đầu tư" span={2}>
              <strong style={{ color: '#0f172a' }}>{project.investor}</strong>
            </Descriptions.Item>
            <Descriptions.Item label="Quỹ đất sử dụng">
              <span style={{ fontWeight: 700, color: '#0369a1' }}>
                {project.landArea ? `${project.landArea.toLocaleString('vi-VN')} ha` : (project.landClearanceStage?.totalArea ? `${project.landClearanceStage.totalArea} ha` : '-')}
              </span>
            </Descriptions.Item>
            <Descriptions.Item label="Địa bàn triển khai">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <MapPin size={14} color="#0798EB" /> {project.district}
              </span>
            </Descriptions.Item>
            <Descriptions.Item label="Tổng mức đầu tư">
              <span style={{ fontSize: 15, fontWeight: 700, color: '#0369a1' }}>
                {project.totalInvestment.toLocaleString('vi-VN')} tỷ VNĐ
              </span>
            </Descriptions.Item>
            <Descriptions.Item label={project.capitalSource === 'NSNN' ? 'Đã giải ngân' : 'Đã thực hiện'}>
              <span style={{ fontSize: 15, fontWeight: 700, color: '#10b981' }}>
                {project.disbursedAmount.toLocaleString('vi-VN')} tỷ VNĐ ({Math.round((project.disbursedAmount / project.totalInvestment) * 100)}%)
              </span>
            </Descriptions.Item>
            <Descriptions.Item label="Ngày khởi công">
              {project.startDate}
            </Descriptions.Item>
            <Descriptions.Item label="Dự kiến hoàn thành">
              <span style={{ fontWeight: 600 }}>{project.finishDate}</span>
            </Descriptions.Item>
          </Descriptions>

          {/* Bổ sung tổng mức đầu tư theo 4 nguồn vốn: Vốn NSTW, Vốn NS Địa phương, Vốn ODA, Vốn xã hội hóa */}
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#0f172a', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Coins size={15} color="#0284c7" /> Cơ cấu tổng mức đầu tư theo 4 nguồn vốn:
            </div>
            <Row gutter={8}>
              <Col span={6}>
                <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 6, padding: '10px 12px', textAlign: 'center' }}>
                  <div style={{ fontSize: 11, color: '#64748b', fontWeight: 600 }}>🏛️ VỐN NSTW</div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: '#0369a1', marginTop: 2 }}>
                    {(project.capitalBreakdown?.centralBudget || 0).toLocaleString('vi-VN')} tỷ
                  </div>
                  <div style={{ fontSize: 10.5, color: '#94a3b8' }}>
                    {project.totalInvestment > 0 ? `${Math.round(((project.capitalBreakdown?.centralBudget || 0) / project.totalInvestment) * 100)}%` : '0%'}
                  </div>
                </div>
              </Col>
              <Col span={6}>
                <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 6, padding: '10px 12px', textAlign: 'center' }}>
                  <div style={{ fontSize: 11, color: '#166534', fontWeight: 600 }}>🏢 VỐN NS ĐỊA PHƯƠNG</div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: '#15803d', marginTop: 2 }}>
                    {(project.capitalBreakdown?.localBudget || 0).toLocaleString('vi-VN')} tỷ
                  </div>
                  <div style={{ fontSize: 10.5, color: '#16a34a' }}>
                    {project.totalInvestment > 0 ? `${Math.round(((project.capitalBreakdown?.localBudget || 0) / project.totalInvestment) * 100)}%` : '0%'}
                  </div>
                </div>
              </Col>
              <Col span={6}>
                <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 6, padding: '10px 12px', textAlign: 'center' }}>
                  <div style={{ fontSize: 11, color: '#1e40af', fontWeight: 600 }}>🌐 VỐN ODA</div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: '#1d4ed8', marginTop: 2 }}>
                    {(project.capitalBreakdown?.odaBudget || 0).toLocaleString('vi-VN')} tỷ
                  </div>
                  <div style={{ fontSize: 10.5, color: '#3b82f6' }}>
                    {project.totalInvestment > 0 ? `${Math.round(((project.capitalBreakdown?.odaBudget || 0) / project.totalInvestment) * 100)}%` : '0%'}
                  </div>
                </div>
              </Col>
              <Col span={6}>
                <div style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: 6, padding: '10px 12px', textAlign: 'center' }}>
                  <div style={{ fontSize: 11, color: '#92400e', fontWeight: 600 }}>🤝 VỐN XÃ HỘI HÓA</div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: '#b45309', marginTop: 2 }}>
                    {(project.capitalBreakdown?.socialBudget || 0).toLocaleString('vi-VN')} tỷ
                  </div>
                  <div style={{ fontSize: 10.5, color: '#d97706' }}>
                    {project.totalInvestment > 0 ? `${Math.round(((project.capitalBreakdown?.socialBudget || 0) / project.totalInvestment) * 100)}%` : '0%'}
                  </div>
                </div>
              </Col>
            </Row>
          </div>

          <div style={{ background: '#f8fafc', padding: 12, borderRadius: 8, border: '1px solid #e2e8f0', marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
              <span style={{ fontWeight: 600, fontSize: 13 }}>Tiến độ tổng thể công trình</span>
              <strong style={{ color: project.status === 'CHAM_TIEN_DO' ? '#ef4444' : '#0284c7' }}>{project.progress}%</strong>
            </div>
            <Progress 
              percent={project.progress} 
              status={project.status === 'CHAM_TIEN_DO' ? 'exception' : 'active'} 
              strokeColor={project.status === 'CHAM_TIEN_DO' ? '#ef4444' : '#0284c7'}
            />
          </div>

          {/* Bổ sung: Danh mục các dự án thành phần / dự án nhỏ (Đối với dự án phức hợp như Thủy lợi Bắc Hưng Hải) */}
          {project.subProjects && project.subProjects.length > 0 && (
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#0f172a', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                <Layers size={15} color="#0284c7" /> Danh mục 4 dự án thành phần / tiểu dự án:
              </div>
              <Table
                dataSource={project.subProjects}
                columns={[
                  {
                    title: 'Mã',
                    dataIndex: 'code',
                    key: 'code',
                    width: 110,
                    render: (c: string) => <Tag color="blue" style={{ fontWeight: 600 }}>{c}</Tag>
                  },
                  {
                    title: 'Tên dự án nhỏ',
                    dataIndex: 'name',
                    key: 'name',
                    render: (n: string) => <strong style={{ color: '#0f172a', fontSize: 12.5 }}>{n}</strong>
                  },
                  {
                    title: 'Tổng mức ĐT',
                    dataIndex: 'investment',
                    key: 'investment',
                    width: 110,
                    align: 'right' as const,
                    render: (v: number) => <span style={{ fontWeight: 600 }}>{v.toLocaleString('vi-VN')} tỷ</span>
                  },
                  {
                    title: 'Tiến độ',
                    dataIndex: 'progress',
                    key: 'progress',
                    width: 90,
                    align: 'center' as const,
                    render: (p: number) => <strong style={{ color: '#0284c7' }}>{p}%</strong>
                  },
                  {
                    title: 'Trạng thái',
                    dataIndex: 'status',
                    key: 'status',
                    width: 120,
                    render: (s: string) => (
                      <Tag color={s === 'DUNG_TIEN_DO' ? 'green' : s === 'CHAM_TIEN_DO' ? 'red' : 'blue'}>
                        {s === 'DUNG_TIEN_DO' ? 'Đúng tiến độ' : s === 'CHAM_TIEN_DO' ? 'Chậm tiến độ' : 'Đang thực hiện'}
                      </Tag>
                    )
                  }
                ]}
                rowKey="id"
                pagination={false}
                size="small"
                bordered
              />
            </div>
          )}

          {/* Bổ sung: Mục nhận xét đánh giá của Ban Chỉ đạo / Lãnh đạo tỉnh */}
          {project.evaluation && (
            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 8, padding: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10, borderBottom: '1px solid #e2e8f0', paddingBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: 13.5, color: '#0f172a' }}>
                  <Sparkles size={16} color="#d97706" /> Nhận xét, đánh giá của Lãnh đạo tỉnh & Tổ công tác:
                </div>
                <div style={{ fontSize: 11.5, color: '#64748b' }}>
                  Đánh giá bởi: <strong>{project.evaluation.evaluatedBy}</strong> · Ngày: {project.evaluation.evaluationDate}
                </div>
              </div>

              <div style={{ fontSize: 12.5, color: '#1e293b', marginBottom: 8, lineHeight: 1.5 }}>
                <strong>Đánh giá chung:</strong> {project.evaluation.generalAssessment}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, marginBottom: 8 }}>
                <div style={{ background: '#f0fdf4', padding: '8px 12px', borderRadius: 6, border: '1px solid #bbf7d0' }}>
                  <div style={{ fontWeight: 700, fontSize: 11.5, color: '#166534', marginBottom: 2 }}>✓ Ưu điểm, kết quả đạt được:</div>
                  <div style={{ fontSize: 12, color: '#15803d' }}>{project.evaluation.strengths}</div>
                </div>
                <div style={{ background: '#fef2f2', padding: '8px 12px', borderRadius: 6, border: '1px solid #fecaca' }}>
                  <div style={{ fontWeight: 700, fontSize: 11.5, color: '#991b1b', marginBottom: 2 }}>⚠️ Tồn tại, hạn chế cần khắc phục:</div>
                  <div style={{ fontSize: 12, color: '#b91c1c' }}>{project.evaluation.drawbacks}</div>
                </div>
              </div>

              <div style={{ background: '#eff6ff', padding: '8px 12px', borderRadius: 6, border: '1px solid #bfdbfe', fontSize: 12, color: '#1e40af' }}>
                <strong>Kết luận & Phương hướng chỉ đạo:</strong> {project.evaluation.direction}
              </div>
            </div>
          )}
        </div>
      )
    },

    // Tab 2. Sửa lại giao diện hiển thị toàn bộ các giai đoạn của dự án
    {
      key: 'stage_content',
      label: '2. Toàn bộ các giai đoạn dự án',
      children: renderMultiStageContent()
    },

    // Tab 3. Theo dõi đôn đốc vướng mắc & Đề xuất kiến nghị
    {
      key: 'expedite',
      label: (
        <span style={{ color: project.status === 'CHAM_TIEN_DO' || project.expediteInfo?.riskLevel === 'NGUY_CO_CHAM' ? '#dc2626' : undefined }}>
          3. Đôn đốc chỉ đạo {project.status === 'CHAM_TIEN_DO' ? '(!)' : ''}
        </span>
      ),
      children: (
        <div>
          {project.expediteInfo?.isDelayedOrRisk ? (
            <div>
              {/* Thẻ cảnh báo điểm nghẽn */}
              <div style={{ background: '#fef2f2', border: '1px solid #fecaca', padding: 14, borderRadius: 8, marginBottom: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8, flexWrap: 'wrap', gap: 6 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#991b1b', fontWeight: 800, fontSize: 14 }}>
                    <ShieldAlert size={18} color="#dc2626" />
                    <span>DỰ ÁN CẦN TẬP TRUNG ĐÔN ĐỐC CHỈ ĐẠO</span>
                    <Tag color="error">{project.expediteInfo.delayedStageLabel}</Tag>
                  </div>
                  <Button 
                    type="primary" 
                    danger 
                    size="small" 
                    icon={<Send size={12} />}
                    onClick={() => setExpediteModalOpen(true)}
                    style={{ fontWeight: 600 }}
                  >
                    Ban hành văn bản đôn đốc
                  </Button>
                </div>

                <div style={{ fontSize: 13, color: '#7f1d1d', lineHeight: 1.5, marginBottom: 8 }}>
                  📍 <strong>Chậm ở đâu:</strong> {project.expediteInfo.bottleneckLocation}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8, fontSize: 12.5, color: '#475569' }}>
                  <div>
                    <strong>Cơ quan chủ trì:</strong> <span style={{ color: '#0369a1', fontWeight: 600 }}>{project.expediteInfo.leadDepartment}</span>
                  </div>
                  <div>
                    <strong>Cơ quan phối hợp:</strong> <span>{project.expediteInfo.cooperatingDepartments.join(', ')}</span>
                  </div>
                </div>
              </div>

              {/* Khó khăn vướng mắc & Đề xuất kiến nghị */}
              <Descriptions bordered size="small" column={1} style={{ marginBottom: 16 }}>
                <Descriptions.Item label="Khó khăn, vướng mắc cụ thể">
                  <div style={{ color: '#b91c1c', fontSize: 12.5, lineHeight: 1.5 }}>
                    {project.expediteInfo.detailedDifficulties}
                  </div>
                </Descriptions.Item>
                <Descriptions.Item label="Đề xuất kiến nghị giải quyết">
                  <div style={{ color: '#1e3a8a', fontSize: 12.5, lineHeight: 1.5, fontWeight: 500 }}>
                    {project.expediteInfo.proposalsAndRecommendations}
                  </div>
                </Descriptions.Item>
              </Descriptions>

              {/* Lịch sử các lần đôn đốc */}
              <div style={{ marginBottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: 700, fontSize: 13.5, color: '#0f172a' }}>
                  Lịch sử văn bản chỉ đạo đôn đốc của Lãnh đạo tỉnh:
                </span>
              </div>

              {project.expediteInfo.expediteHistory && project.expediteInfo.expediteHistory.length > 0 ? (
                <Timeline
                  items={project.expediteInfo.expediteHistory.map((item) => ({
                    color: 'red',
                    children: (
                      <div style={{ paddingBottom: 6 }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <strong style={{ fontSize: 13, color: '#991b1b' }}>{item.action}</strong>
                          <span style={{ fontSize: 11.5, color: '#64748b' }}>{item.date}</span>
                        </div>
                        <div style={{ fontSize: 12, color: '#334155', marginTop: 2 }}>
                          Người ký: <strong>{item.signer}</strong> {item.feedbackDeadline && ` | Hạn báo cáo: ${item.feedbackDeadline}`}
                        </div>
                        <div style={{ fontSize: 12, color: '#475569', marginTop: 4, background: '#f8fafc', padding: 8, borderRadius: 4, borderLeft: '3px solid #dc2626' }}>
                          "{item.content}"
                        </div>
                      </div>
                    )
                  }))}
                />
              ) : (
                <Alert message="Chưa có văn bản đôn đốc chính thức nào cho dự án này" type="info" showIcon />
              )}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '30px 20px' }}>
              <CheckCircle2 size={40} color="#16a34a" style={{ marginBottom: 10 }} />
              <div style={{ fontWeight: 700, fontSize: 15, color: '#166534' }}>
                Dự án đang triển khai đúng tiến độ kế hoạch
              </div>
              <div style={{ fontSize: 12.5, color: '#64748b', marginTop: 4 }}>
                Hiện không có khó khăn, vướng mắc phát sinh cần UBND tỉnh ban hành văn bản đôn đốc.
              </div>
            </div>
          )}
        </div>
      )
    },

    // Tab 4. Bản đồ & Mốc tiến độ
    {
      key: 'map',
      label: '4. Bản đồ & Mốc việc',
      children: (
        <div>
          <div style={{ 
            height: 180, 
            background: '#e0f2fe', 
            borderRadius: 8, 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center',
            border: '2px dashed #0284c7',
            padding: 16,
            textAlign: 'center',
            marginBottom: 16
          }}>
            <Navigation size={30} color="#0284c7" style={{ marginBottom: 6 }} />
            <div style={{ fontWeight: 700, fontSize: 14, color: '#0369a1' }}>
              VỊ TRÍ DỰ ÁN TRÊN BẢN ĐỒ KHÔNG GIAN HƯNG YÊN
            </div>
            <div style={{ fontSize: 12.5, color: '#334155', marginTop: 3 }}>
              Tọa độ: <strong>{project.coordinates[0].toFixed(4)}° N, {project.coordinates[1].toFixed(4)}° E</strong> | Địa bàn: {project.district}
            </div>
            <Tag color={project.capitalSource === 'NSNN' ? 'blue' : 'gold'} style={{ marginTop: 8 }}>
              {project.capitalSource === 'NSNN' ? 'Lớp GIS: Vốn Ngân sách Nhà nước' : 'Lớp GIS: Vốn Ngoài Ngân sách'}
            </Tag>
          </div>

          <div style={{ fontWeight: 700, fontSize: 13.5, color: '#0f172a', marginBottom: 10 }}>
            Tiến độ các mốc sự kiện quan trọng:
          </div>

          <Timeline
            items={project.milestones.map(m => ({
              color: m.status === 'HOAN_THANH' ? 'green' : m.status === 'CHAM' ? 'red' : m.status === 'DANG_LAM' ? 'blue' : 'gray',
              children: (
                <div style={{ paddingBottom: 6 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <strong style={{ fontSize: 13 }}>{m.name}</strong>
                    <Tag color={m.status === 'HOAN_THANH' ? 'success' : m.status === 'CHAM' ? 'error' : m.status === 'DANG_LAM' ? 'processing' : 'default'}>
                      {m.status === 'HOAN_THANH' ? 'Đã xong' : m.status === 'CHAM' ? 'Chậm tiến độ' : m.status === 'DANG_LAM' ? 'Đang thực hiện' : 'Chưa đến hạn'}
                    </Tag>
                  </div>
                  <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>
                    Thời hạn mốc: <strong>{m.date}</strong>
                  </div>
                </div>
              )
            }))}
          />
        </div>
      )
    }
  ];

  return (
    <>
      <Drawer
        title={
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Building2 size={18} color="#0798EB" />
            <span style={{ fontWeight: 700, color: '#1e293b' }}>HỒ SƠ DỰ ÁN TRỌNG ĐIỂM: {project.code}</span>
          </div>
        }
        placement="right"
        width={860}
        onClose={onClose}
        open={open}
      >
        <div style={{ marginBottom: 16 }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: '#0f172a', margin: '0 0 6px 0', lineHeight: 1.4 }}>
            {project.name}
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <StatusBadge status={project.status} />
            <Tag color="blue">{sectorLabels[project.sector]}</Tag>
            <Tag color={project.capitalSource === 'NSNN' ? 'cyan' : 'gold'}>
              {capitalLabels[project.capitalSource]}
            </Tag>
            <span style={{ fontSize: 12, color: '#64748b' }}>Chủ đầu tư: <strong>{project.investor}</strong></span>
          </div>
        </div>

        <Tabs items={tabItems} defaultActiveKey="info" type="card" />
      </Drawer>

      {/* Modal đôn đốc mở trực tiếp từ hồ sơ */}
      <ExpediteModal
        project={project}
        open={expediteModalOpen}
        onClose={() => setExpediteModalOpen(false)}
      />
    </>
  );
};
