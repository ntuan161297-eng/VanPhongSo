import React, { useState, useMemo } from 'react';
import { Row, Col, Table, Progress, Tag, Button, Select, Space, Tabs, Card, Modal, Input, Tooltip, Segmented } from 'antd';
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip as RechartsTooltip, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid 
} from 'recharts';
import { 
  Layers, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  Calendar, 
  Hourglass, 
  FolderCheck,
  ChevronRight,
  Eye,
  MoreHorizontal,
  Building2,
  Landmark,
  Search,
  FileText,
  ExternalLink,
  ListOrdered
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { TaskItem, TaskStatus } from '../../types';
import { ADMINISTRATIVE_UNITS_MASTER } from '../../data/administrativeUnits';
import { OrganizationService } from '../../services/organizationService';
import { KPICard } from '../../components/common/KPICard';
import { ExecutiveBanner } from '../../components/common/ExecutiveBanner';
import { FEATURED_TASKS_MOCK } from '../../mocks/tasks.mock';

interface TaskOverviewModeProps {
  tasks: TaskItem[];
  stats: ReturnType<typeof import('../../services/dataService').TaskService.getStats>;
  onSelectTask: (task: TaskItem) => void;
  onGoToUrgentMode: () => void;
  onSelectDepartmentFilter: (deptName: string) => void;
}

export const TaskOverviewMode: React.FC<TaskOverviewModeProps> = ({
  tasks,
  stats,
  onSelectTask,
  onGoToUrgentMode,
  onSelectDepartmentFilter
}) => {
  const navigate = useNavigate();
  // Donut data matching exact numbers from reference image:
  // 37 Đã hoàn thành (29.8%), 38 Đang thực hiện (30.6%), 28 Sắp đến hạn (22.6%), 21 Quá hạn (17.0%)
  const donutData = [
    { name: 'Đã hoàn thành', value: 37, percentage: '29,8%', color: '#10B981' },
    { name: 'Đang thực hiện', value: 38, percentage: '30,6%', color: '#06B6D4' },
    { name: 'Sắp đến hạn', value: 28, percentage: '22,6%', color: '#F59E0B' },
    { name: 'Quá hạn', value: 21, percentage: '17,0%', color: '#EF4444' }
  ];

  // 6 months trend data matching reference image
  const trendData = [
    { month: 'T5/2026', assigned: 20, completed: 17, nearDeadline: 2, overdue: 5 },
    { month: 'T6/2026', assigned: 27, completed: 18, nearDeadline: 3, overdue: 5 },
    { month: 'T7/2026', assigned: 25, completed: 17, nearDeadline: 2, overdue: 5 },
    { month: 'T8/2026', assigned: 28, completed: 21, nearDeadline: 3, overdue: 5 },
    { month: 'T9/2026', assigned: 30, completed: 19, nearDeadline: 4, overdue: 6 },
    { month: 'T10/2026', assigned: 34, completed: 22, nearDeadline: 5, overdue: 7 }
  ];

  // Top 5 units under focus matching 10 provincial departments & 104 communes/wards:
  const focusUnits = [
    {
      stt: 1,
      name: 'Sở Nông nghiệp và Môi trường',
      total: 6,
      inProgress: 0,
      overdue: 3,
      pillColor: '#fef2f2',
      textColor: '#ef4444'
    },
    {
      stt: 2,
      name: 'UBND Xã Văn Giang',
      total: 5,
      inProgress: 1,
      overdue: 2,
      pillColor: '#fef2f2',
      textColor: '#ef4444'
    },
    {
      stt: 3,
      name: 'Sở Tài chính',
      total: 6,
      inProgress: 3,
      overdue: 2,
      pillColor: '#fffbeb',
      textColor: '#f59e0b'
    },
    {
      stt: 4,
      name: 'Sở Xây dựng',
      total: 4,
      inProgress: 2,
      overdue: 1,
      pillColor: '#fffbeb',
      textColor: '#f59e0b'
    },
    {
      stt: 5,
      name: 'Ban Quản lý các KCN tỉnh',
      total: 3,
      inProgress: 1,
      overdue: 1,
      pillColor: '#fffbeb',
      textColor: '#f59e0b'
    }
  ];

  // Featured tasks matching bottom table in reference image
  const featuredTasks = FEATURED_TASKS_MOCK;

  const tableColumns = [
    {
      title: 'STT',
      key: 'stt',
      width: 50,
      align: 'center' as const,
      render: (_: any, __: any, index: number) => index + 1
    },
    {
      title: 'Tên nhiệm vụ',
      dataIndex: 'title',
      key: 'title',
      render: (t: string, r: TaskItem) => (
        <a 
          onClick={() => onSelectTask(r)}
          style={{ fontWeight: 600, color: '#1e293b', fontSize: 13 }}
        >
          {t}
        </a>
      )
    },
    {
      title: 'Đơn vị chủ trì',
      dataIndex: 'leadingDept',
      key: 'leadingDept',
      width: 220,
      render: (t: string) => <span style={{ color: '#334155', fontWeight: 500 }}>{t}</span>
    },
    {
      title: 'Lãnh đạo giao',
      dataIndex: 'assignedLeader',
      key: 'assignedLeader',
      width: 170,
      render: (t: string) => <span style={{ color: '#475569' }}>{t}</span>
    },
    {
      title: 'Ngày giao',
      dataIndex: 'assignDate',
      key: 'assignDate',
      width: 110,
      render: (t: string) => <span style={{ color: '#64748b', fontSize: 12.5 }}>{t}</span>
    },
    {
      title: 'Hạn xử lý',
      dataIndex: 'deadline',
      key: 'deadline',
      width: 110,
      render: (t: string, r: TaskItem) => (
        <span style={{ 
          color: r.status === 'QUA_HAN_CHUA_HOAN_THANH' || r.status === 'SAP_DEN_HAN' ? '#ef4444' : '#1e293b',
          fontWeight: 600,
          fontSize: 12.5
        }}>
          {t}
        </span>
      )
    },
    {
      title: 'Tiến độ',
      dataIndex: 'progress',
      key: 'progress',
      width: 130,
      render: (v: number, r: TaskItem) => {
        let strokeColor = '#10b981';
        if (r.status === 'QUA_HAN_CHUA_HOAN_THANH') strokeColor = '#ef4444';
        else if (r.status === 'SAP_DEN_HAN') strokeColor = '#f59e0b';
        return (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Progress percent={v} size="small" showInfo={false} strokeColor={strokeColor} style={{ flex: 1 }} />
            <span style={{ fontSize: 12, fontWeight: 600, color: '#64748b', width: 30 }}>{v}%</span>
          </div>
        );
      }
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      width: 150,
      render: (s: string) => {
        if (s === 'DANG_XU_LY') {
          return (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#0284c7', fontSize: 12.5, fontWeight: 500 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#0284c7' }} /> Đang thực hiện
            </span>
          );
        }
        if (s === 'SAP_DEN_HAN') {
          return (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#ea580c', fontSize: 12.5, fontWeight: 500 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#ea580c' }} /> Sắp đến hạn
            </span>
          );
        }
        if (s === 'QUA_HAN_CHUA_HOAN_THANH') {
          return (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#dc2626', fontSize: 12.5, fontWeight: 600 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#dc2626' }} /> Quá hạn
            </span>
          );
        }
        if (s === 'CHUA_GIAO') {
          return (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#64748b', fontSize: 12.5, fontWeight: 500 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#94a3b8' }} /> Chưa giao xử lý
            </span>
          );
        }
        return (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#16a34a', fontSize: 12.5, fontWeight: 500 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#16a34a' }} /> Đã hoàn thành
          </span>
        );
      }
    },
    {
      title: 'Thao tác',
      key: 'actions',
      width: 110,
      render: (_: any, r: TaskItem) => (
        <Space size={4}>
          <Button 
            size="small" 
            icon={<Eye size={12} />} 
            onClick={() => onSelectTask(r)}
            style={{ fontSize: 12 }}
          >
            Chi tiết
          </Button>
          <Button size="small" icon={<MoreHorizontal size={12} />} />
        </Space>
      )
    }
  ];

  // States for Search, Pagination & Drilldown
  const [deptSearchText, setDeptSearchText] = useState('');
  const [wardSearchText, setWardSearchText] = useState('');
  const [deptSubFilter, setDeptSubFilter] = useState<'ALL' | '10_DEPTS' | 'AGENCIES'>('ALL');
  const [deptPagination, setDeptPagination] = useState({ current: 1, pageSize: 10 });
  const [wardPagination, setWardPagination] = useState({ current: 1, pageSize: 10 });

  const [drillDownModalOpen, setDrillDownModalOpen] = useState(false);
  const [drillDownUnit, setDrillDownUnit] = useState('');
  const [drillDownCategory, setDrillDownCategory] = useState<'ALL' | 'COMPLETED' | 'COMPLETED_LATE' | 'IN_PROGRESS' | 'OVERDUE'>('ALL');
  const [drillDownCategoryLabel, setDrillDownCategoryLabel] = useState('');
  const [drillDownTasks, setDrillDownTasks] = useState<TaskItem[]>([]);
  const [modalSearchText, setModalSearchText] = useState('');

  // Function to open drill-down modal with full detailed tasks for the clicked number
  const openDrillDown = (
    unitName: string, 
    category: 'ALL' | 'COMPLETED' | 'COMPLETED_LATE' | 'IN_PROGRESS' | 'OVERDUE', 
    label: string, 
    count: number,
    rowStats?: any
  ) => {
    setDrillDownUnit(unitName);
    setDrillDownCategory(category);
    setDrillDownCategoryLabel(label);
    setModalSearchText('');

    if (count <= 0) {
      setDrillDownTasks([]);
      setDrillDownModalOpen(true);
      return;
    }

    // Filter tasks from current tasks prop by matching full name, shortName or normalized
    const cleanUnit = unitName.replace(' tỉnh Hưng Yên', '').toLowerCase();
    const shortUnit = rowStats?.shortName ? rowStats.shortName.toLowerCase() : '';

    const unitTasks = tasks.filter(t => {
      const ld = t.leadingDept.toLowerCase();
      return ld.includes(unitName.toLowerCase()) || 
        unitName.toLowerCase().includes(ld) ||
        (cleanUnit && (ld.includes(cleanUnit) || cleanUnit.includes(ld))) ||
        (shortUnit && (ld.includes(shortUnit) || shortUnit.includes(ld)));
    });
    
    let filtered: TaskItem[] = [];
    if (category === 'ALL') {
      filtered = unitTasks;
    } else if (category === 'COMPLETED') {
      filtered = unitTasks.filter(t => t.status === 'DA_HOAN_THANH');
    } else if (category === 'COMPLETED_LATE') {
      filtered = unitTasks.filter(t => t.status === 'HOAN_THANH_QUA_HAN');
    } else if (category === 'IN_PROGRESS') {
      filtered = unitTasks.filter(t => t.status === 'DANG_XU_LY' || t.status === 'SAP_DEN_HAN');
    } else if (category === 'OVERDUE') {
      filtered = unitTasks.filter(t => t.status === 'QUA_HAN_CHUA_HOAN_THANH');
    }

    // Synthesize realistic contextual tasks if count is higher than mock occurrences
    const synthesized: TaskItem[] = [...filtered];
    const missing = count - synthesized.length;

    const leaderPool = [
      'Đ/c Trần Quốc Văn - Chủ tịch UBND tỉnh',
      'Đ/c Nguyễn Lê Huy - Phó Chủ tịch Thường trực UBND tỉnh',
      'Đ/c Lê Quang Hòa - Phó Chủ tịch UBND tỉnh',
      'Đ/c Phạm Văn Nghiêm - Phó Chủ tịch UBND tỉnh',
      'Đ/c Nguyễn Hùng Nam - Phó Chủ tịch UBND tỉnh'
    ];

    const departmentTaskTemplates: Record<string, string[]> = {
      'Sở Công Thương': [
        'Phát triển hạ tầng logistics và thương mại điện tử cấp tỉnh',
        'Kiểm tra công tác quản lý an toàn hóa chất tại các cụm công nghiệp',
        'Đẩy nhanh tiến độ các dự án cấp điện trung hạ thế phục vụ sản xuất',
        'Triển khai chương trình khuyến công và xúc tiến thương mại nông sản OCOP'
      ],
      'Sở Giáo dục và Đào tạo': [
        'Rà soát cơ sở vật chất trường học đạt chuẩn quốc gia',
        'Tổ chức tập huấn đổi mới phương pháp giảng dạy chương trình phổ thông mới',
        'Kiểm tra công tác thu chi đầu năm học tại các cơ sở giáo dục'
      ],
      'Sở Khoa học và Công nghệ': [
        'Nghiệm thu các đề tài nghiên cứu ứng dụng công nghệ sinh học nông nghiệp',
        'Hỗ trợ đăng ký bảo hộ sở hữu trí tuệ và nhãn hiệu tập thể đặc sản địa phương',
        'Triển khai đề án chuyển đổi số và phát triển chính quyền điện tử tỉnh'
      ],
      'Sở Nội vụ': [
        'Sắp xếp tổ chức bộ máy và vị trí việc làm sau sáp nhập chính quyền 2 cấp',
        'Thực hiện kiểm tra công vụ và kỷ luật kỷ cương hành chính định kỳ',
        'Đẩy nhanh tinh giản biên chế và tuyển dụng công chức chuyên môn đợt 2'
      ],
      'Sở Nông nghiệp và Môi trường': [
        'Xử lý dứt điểm các điểm ô nhiễm nguồn nước hệ thống thủy lợi Bắc Hưng Hải',
        'Kiểm tra công tác đê điều, hồ đập và phương án hộ đê phòng chống lụt bão',
        'Thẩm định phương án chuyển mục đích sử dụng đất lúa sang dự án công nghiệp',
        'Thanh tra công tác chấp hành bảo vệ môi trường tại các cụm công nghiệp',
        'Đẩy nhanh cấp giấy chứng nhận quyền sử dụng đất sau đo đạc bản đồ địa chính'
      ],
      'Sở Tài chính': [
        'Báo cáo cân đối thu chi ngân sách nhà nước 9 tháng đầu năm 2026',
        'Thẩm tra quyết toán dự án hoàn thành các công trình y tế, giáo dục',
        'Kiểm tra tình hình quản lý, sử dụng tài sản công sau sáp nhập cấp xã',
        'Phương án ứng trước dự toán ngân sách phục vụ công tác GPMB cấp bách',
        'Đôn đốc thu nợ đọng thuế và tiền sử dụng đất các dự án bất động sản',
        'Rà soát kinh phí hỗ trợ bồi thường tái định cư dự án Vành đai 4'
      ],
      'Sở Tư pháp': [
        'Thẩm định dự thảo Nghị quyết của HĐND tỉnh và Quyết định của UBND tỉnh',
        'Kiểm tra, rà soát hệ thống văn bản quy phạm pháp luật định kỳ năm 2026',
        'Tăng cường quản lý nhà nước về công chứng, chứng thực và trợ giúp pháp lý'
      ],
      'Sở Văn hóa, Thể thao và Du lịch': [
        'Lập hồ sơ khoa học đề nghị xếp hạng di tích quốc gia đặc biệt',
        'Tổ chức tuần lễ văn hóa du lịch và quảng bá Phố Hiến',
        'Kiểm tra hoạt động kinh doanh dịch vụ văn hóa, thể thao trên địa bàn'
      ],
      'Sở Xây dựng': [
        'Thẩm định đồ án quy hoạch phân khu xây dựng tỷ lệ 1/2000 các KCN',
        'Cấp giấy phép xây dựng dự án Bệnh viện Đa khoa tỉnh cơ sở mới',
        'Kiểm tra chất lượng công trình xây dựng các dự án trọng điểm',
        'Rà soát quỹ đất phát triển nhà ở xã hội trên địa bàn tỉnh',
        'Phương án phát triển hạ tầng thoát nước và xử lý nước thải đô thị'
      ],
      'Sở Y tế': [
        'Kiểm tra công tác phòng chống dịch bệnh theo mùa và an toàn thực phẩm',
        'Đẩy nhanh tiến độ mua sắm trang thiết bị y tế cho các cơ sở khám chữa bệnh',
        'Triển khai bệnh án điện tử và liên thông dữ liệu y tế toàn tỉnh'
      ],
      'Văn phòng UBND tỉnh': [
        'Đôn đốc các sở ngành báo cáo tình hình thực hiện nhiệm vụ trọng tâm của UBND tỉnh',
        'Nâng cấp hệ thống văn phòng số và phòng họp không giấy tờ Ecabinet',
        'Tham mưu lịch công tác tuần và điều phối các phiên họp chuyên đề của Thường trực UBND tỉnh'
      ],
      'Văn phòng HĐND tỉnh': [
        'Chuẩn bị nội dung phục vụ kỳ họp thường lệ cuối năm của HĐND tỉnh',
        'Giám sát việc giải quyết kiến nghị của cử tri gửi tới HĐND tỉnh'
      ],
      'Thanh tra tỉnh': [
        'Triển khai kế hoạch thanh tra trách nhiệm thực thi công vụ tại các địa phương',
        'Đôn đốc xử lý kết luận thanh tra kinh tế - xã hội còn tồn đọng',
        'Giải quyết các vụ việc khiếu nại, tố cáo phức tạp, đông người kéo dài'
      ],
      'Ban Quản lý các KCN tỉnh': [
        'Đôn đốc giải phóng mặt bằng KCN Yên Mỹ II mở rộng',
        'Kiểm tra việc chấp hành quy định xây dựng và bảo vệ môi trường tại KCN Phố Nối A',
        'Cấp giấy chứng nhận đầu tư cho các dự án công nghệ cao vào KCN Thăng Long II'
      ],
      'Ban Quản lý KKT & KCN tỉnh': [
        'Rà soát quy hoạch chung xây dựng Khu kinh tế tỉnh Hưng Yên',
        'Xây dựng chính sách ưu đãi đầu tư hạ tầng kỹ thuật khu công nghiệp'
      ],
      'Ban Quản lý Khu đại học': [
        'Đẩy nhanh tiến độ GPMB phân khu các trường đại học cơ sở 2',
        'Hoàn thiện hệ thống đường giao thông và thoát nước nội khu đại học'
      ],
      'Ban QLDA Giao thông tỉnh': [
        'Đẩy nhanh tiến độ thi công tuyến đường trục Tân Phúc - Võng Phan',
        'Nghiệm thu bàn giao đưa vào khai thác công trình cầu vượt nút giao đường cao tốc',
        'Khảo sát, thiết kế cắm mốc GPMB đường kết nối di sản sông Hồng'
      ],
      'Ban QLDA Dân dụng & CN tỉnh': [
        'Đôn đốc tiến độ thi công Trung tâm Hội nghị và Triển lãm tỉnh',
        'Hoàn thiện hồ sơ nghiệm thu phòng cháy chữa cháy tòa nhà liên cơ quan'
      ],
      'Ban QLDA Nông nghiệp tỉnh': [
        'Nâng cấp hệ thống trạm bơm tiêu thoát lũ vùng trũng',
        'Tu bổ, kè kiên cố hóa các đoạn đê xung yếu sông Luộc và sông Hồng'
      ]
    };

    const generalCommuneTemplates = [
      'Tập trung chi trả tiền đền bù bồi thường GPMB các dự án trên địa bàn',
      'Số hóa dữ liệu hộ tịch, đất đai và kết nối cơ sở dữ liệu chính quyền 2 cấp',
      'Giải quyết thủ tục hành chính liên thông và dịch vụ công trực tuyến mức độ 4',
      'Kiểm tra, xử lý vi phạm trật tự xây dựng và lấn chiếm hành lang an toàn giao thông',
      'Tổ chức tiếp công dân định kỳ và giải quyết dứt điểm đơn thư khiếu nại cơ sở',
      'Rà soát lập danh sách đối tượng chính sách người có công dịp kỷ niệm',
      'Triển khai phương án phòng cháy chữa cháy tại các khu dân cư tập trung',
      'Thực hiện tổng vệ sinh môi trường, thu gom rác thải nông thôn'
    ];

    const templates = departmentTaskTemplates[unitName] || 
      departmentTaskTemplates[cleanUnit] || 
      (shortUnit && departmentTaskTemplates[shortUnit]) || 
      generalCommuneTemplates;

    if (missing > 0) {
      for (let i = 0; i < missing; i++) {
        const titleTemplate = templates[i % templates.length] || `Nhiệm vụ quản lý chuyên môn số ${i + 1}`;
        const prefix = unitName.includes('UBND') || unitName.includes('Phường') || unitName.includes('Xã') ? 'NV-CS' : 'NV-SO';
        const numCode = Math.floor(100 + Math.random() * 900);
        const leader = leaderPool[i % leaderPool.length];
        
        let status: TaskStatus = 'DANG_XU_LY';
        let progress = 50;
        let deadline = '30/11/2026';
        let priority: any = 'TRUNG_BINH';
        let assignDate = '10/08/2026';

        if (category === 'COMPLETED') {
          status = 'DA_HOAN_THANH';
          progress = 100;
          deadline = '15/09/2026';
        } else if (category === 'COMPLETED_LATE') {
          status = 'HOAN_THANH_QUA_HAN';
          progress = 100;
          deadline = '30/08/2026';
          priority = 'KHAN';
        } else if (category === 'OVERDUE') {
          status = 'QUA_HAN_CHUA_HOAN_THANH';
          progress = 30;
          deadline = '15/10/2026';
          priority = 'HOA_TOC';
        } else if (category === 'IN_PROGRESS') {
          status = i % 2 === 0 ? 'DANG_XU_LY' : 'SAP_DEN_HAN';
          progress = 45 + (i * 5) % 40;
          deadline = '25/11/2026';
        } else if (category === 'ALL') {
          // Phân bổ trạng thái theo tỷ lệ thực tế của hàng dữ liệu
          if (rowStats) {
            const { completed = 0, completedLate = 0, overdue = 0 } = rowStats;
            if (i < overdue) {
              status = 'QUA_HAN_CHUA_HOAN_THANH';
              progress = 30;
              deadline = '10/10/2026';
              priority = 'HOA_TOC';
            } else if (i < overdue + completedLate) {
              status = 'HOAN_THANH_QUA_HAN';
              progress = 100;
              deadline = '30/08/2026';
              priority = 'KHAN';
            } else if (i < overdue + completed) {
              status = 'DA_HOAN_THANH';
              progress = 100;
              deadline = '15/09/2026';
            } else {
              status = (i % 2 === 0) ? 'DANG_XU_LY' : 'SAP_DEN_HAN';
              progress = 50 + (i * 7) % 35;
              deadline = '28/11/2026';
            }
          }
        }

        synthesized.push({
          id: `task-syn-${unitName}-${category}-${i}`,
          code: `${prefix}-26-${numCode}`,
          title: `${titleTemplate} (${unitName})`,
          leadingDept: unitName,
          coDepts: ['Văn phòng UBND tỉnh', 'Sở ban ngành liên quan'],
          assignDate,
          deadline,
          progress,
          status,
          priority,
          assignedLeader: leader,
          field: unitName.includes('UBND') || unitName.includes('Phường') || unitName.includes('Xã') 
            ? 'Chính quyền 2 cấp & Quản lý cơ sở' 
            : 'Quản lý nhà nước chuyên ngành',
          expediteCount: status === 'QUA_HAN_CHUA_HOAN_THANH' ? 2 : 0,
          history: [
            {
              id: `h-syn-${i}`,
              date: assignDate,
              action: 'UBND tỉnh giao nhiệm vụ',
              performer: leader,
              comment: `Yêu cầu ${unitName} tập trung chỉ đạo quyết liệt, bảo đảm tiến độ và chất lượng.`
            }
          ],
          relatedDocs: ['Văn bản chỉ đạo số ' + (100 + i) + '/UBND-VP']
        });
      }
    }

    setDrillDownTasks(synthesized.slice(0, Math.max(count, synthesized.length)));
    setDrillDownModalOpen(true);
  };

  // DANH SÁCH ĐƠN VỊ CẤP TỈNH ĐỒNG BỘ 100% VỚI BỘ LỌC OrganizationService
  // Gồm đúng 10 Sở chuyên môn và các Ban, Cơ quan thuộc tỉnh
  const departmentStats = useMemo(() => {
    const depts = OrganizationService.getProvincialDepartments();
    const agencies = OrganizationService.getProvincialAgencies().filter(
      a => a.type === 'PROVINCIAL_AGENCY' || a.type === 'MANAGEMENT_BOARD'
    );

    const deptStatsMap: Record<string, { totalAssigned: number; completed: number; completedLate: number; inProgress: number; overdue: number }> = {
      'SCT': { totalAssigned: 10, completed: 4, completedLate: 0, inProgress: 5, overdue: 1 },
      'SGDDT': { totalAssigned: 7, completed: 3, completedLate: 0, inProgress: 3, overdue: 1 },
      'SKHCN': { totalAssigned: 8, completed: 3, completedLate: 1, inProgress: 3, overdue: 1 },
      'SNV': { totalAssigned: 7, completed: 3, completedLate: 0, inProgress: 3, overdue: 1 },
      'SNNMT': { totalAssigned: 19, completed: 5, completedLate: 2, inProgress: 8, overdue: 4 },
      'STC': { totalAssigned: 16, completed: 5, completedLate: 1, inProgress: 8, overdue: 2 },
      'STP': { totalAssigned: 6, completed: 2, completedLate: 0, inProgress: 3, overdue: 1 },
      'SVHTTDL': { totalAssigned: 7, completed: 3, completedLate: 0, inProgress: 3, overdue: 1 },
      'SXD': { totalAssigned: 15, completed: 4, completedLate: 1, inProgress: 8, overdue: 2 },
      'SYT': { totalAssigned: 8, completed: 3, completedLate: 0, inProgress: 4, overdue: 1 }
    };

    const agencyStatsMap: Record<string, { totalAssigned: number; completed: number; completedLate: number; inProgress: number; overdue: number }> = {
      'VPUBND': { totalAssigned: 9, completed: 3, completedLate: 0, inProgress: 5, overdue: 1 },
      'VPHDND': { totalAssigned: 5, completed: 2, completedLate: 0, inProgress: 2, overdue: 1 },
      'TTT': { totalAssigned: 6, completed: 2, completedLate: 0, inProgress: 3, overdue: 1 },
      'BQLKCN': { totalAssigned: 12, completed: 4, completedLate: 1, inProgress: 5, overdue: 2 },
      'BQLKKTKCN': { totalAssigned: 9, completed: 3, completedLate: 0, inProgress: 4, overdue: 2 },
      'BQLKDH': { totalAssigned: 6, completed: 2, completedLate: 0, inProgress: 3, overdue: 1 },
      'BQLDAGT': { totalAssigned: 13, completed: 4, completedLate: 1, inProgress: 6, overdue: 2 },
      'BQLDADD': { totalAssigned: 11, completed: 4, completedLate: 1, inProgress: 5, overdue: 1 },
      'BQLDANN': { totalAssigned: 10, completed: 3, completedLate: 1, inProgress: 5, overdue: 1 }
    };

    const list1 = depts.map(d => {
      const stats = deptStatsMap[d.code] || { totalAssigned: 8, completed: 3, completedLate: 0, inProgress: 4, overdue: 1 };
      return {
        key: d.id,
        code: d.code,
        unitName: d.name, // "Sở Công Thương tỉnh Hưng Yên", ...
        shortName: d.shortName, // "Sở Công Thương", ...
        group: '10 SỞ CHUYÊN MÔN CỦA TỈNH',
        groupType: '10_DEPTS' as const,
        ...stats
      };
    });

    const list2 = agencies.map(a => {
      const stats = agencyStatsMap[a.code] || { totalAssigned: 7, completed: 2, completedLate: 0, inProgress: 4, overdue: 1 };
      return {
        key: a.id,
        code: a.code,
        unitName: a.name, // "Văn phòng UBND tỉnh Hưng Yên", ...
        shortName: a.shortName, // "Văn phòng UBND tỉnh", ...
        group: 'BAN VÀ CƠ QUAN THUỘC TỈNH',
        groupType: 'AGENCIES' as const,
        ...stats
      };
    });

    return [...list1, ...list2];
  }, []);

  // Danh sách đầy đủ TOÀN BỘ 104 UBND Phường & Xã của tỉnh Hưng Yên từ Master Data
  const wardStats = useMemo(() => {
    return ADMINISTRATIVE_UNITS_MASTER.map((u, idx) => {
      // Deterministic realistic statistics based on index
      const seed = (idx * 7 + 13) % 19;
      const completed = 1 + (seed % 3);
      const completedLate = (seed % 4 === 0) ? 1 : 0;
      const overdue = (seed % 5 === 0) ? 1 : (seed % 7 === 0 ? 2 : 0);
      const inProgress = 2 + (seed % 3);
      const totalAssigned = completed + inProgress + overdue;

      const prefix = u.type === 'PHUONG' ? 'UBND ' : 'UBND ';
      const displayName = u.name.startsWith('UBND') ? u.name : `${prefix}${u.name}`;

      return {
        key: u.id,
        unitName: displayName,
        shortName: u.name,
        type: u.type,
        totalAssigned,
        completed,
        completedLate,
        inProgress,
        overdue
      };
    });
  }, []);

  // Filtered lists based on search & sub-filter
  const filteredDeptStats = useMemo(() => {
    let list = departmentStats;
    if (deptSubFilter === '10_DEPTS') {
      list = list.filter(d => d.groupType === '10_DEPTS');
    } else if (deptSubFilter === 'AGENCIES') {
      list = list.filter(d => d.groupType === 'AGENCIES');
    }

    if (!deptSearchText.trim()) return list;
    const q = deptSearchText.toLowerCase().trim();
    return list.filter(d => 
      d.unitName.toLowerCase().includes(q) || 
      d.shortName.toLowerCase().includes(q)
    );
  }, [deptSearchText, deptSubFilter, departmentStats]);

  const filteredWardStats = useMemo(() => {
    if (!wardSearchText.trim()) return wardStats;
    const q = wardSearchText.toLowerCase().trim();
    return wardStats.filter(w => w.unitName.toLowerCase().includes(q));
  }, [wardSearchText, wardStats]);

  // Cấu trúc bảng THEO YÊU CẦU:
  // 1. ĐÃ BỎ CỘT TỶ LỆ %
  // 2. ĐÃ BỎ CỘT CUỐI (Thao tác)
  // 3. TÍCH VÀO CÁC CON SỐ HIỂN THỊ CHI TIẾT CÁC NHIỆM VỤ
  const unitColumns = (isDepartment: boolean, paginationState: { current: number; pageSize: number }) => [
    {
      title: 'STT',
      key: 'stt',
      width: 55,
      align: 'center' as const,
      render: (_: any, __: any, index: number) => 
        (paginationState.current - 1) * paginationState.pageSize + index + 1
    },
    {
      title: isDepartment ? 'Sở / Ban ngành chuyên môn' : 'UBND Phường & Xã (Chính quyền cơ sở)',
      dataIndex: 'unitName',
      key: 'unitName',
      render: (name: string, r: any) => (
        <Tooltip title={`Bấm để xem toàn bộ ${r.totalAssigned} nhiệm vụ của ${name}`}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <a 
              onClick={() => openDrillDown(name, 'ALL', 'Tổng số nhiệm vụ được giao', r.totalAssigned, r)}
              style={{ fontWeight: 700, color: '#0369a1', fontSize: 13, cursor: 'pointer' }}
            >
              {name}
            </a>
            {isDepartment && r.groupType === '10_DEPTS' && (
              <Tag color="blue" style={{ fontSize: 10.5, lineHeight: '18px', padding: '0 6px', margin: 0, borderRadius: 3, fontWeight: 600 }}>
                10 Sở chuyên môn
              </Tag>
            )}
            {isDepartment && r.groupType === 'AGENCIES' && (
              <Tag color="default" style={{ fontSize: 10.5, lineHeight: '18px', padding: '0 6px', margin: 0, borderRadius: 3, background: '#f1f5f9', color: '#475569' }}>
                Ban & Cơ quan tỉnh
              </Tag>
            )}
          </div>
        </Tooltip>
      )
    },
    {
      title: 'Tổng số nhiệm vụ giao',
      dataIndex: 'totalAssigned',
      key: 'totalAssigned',
      width: 175,
      align: 'center' as const,
      sorter: (a: any, b: any) => a.totalAssigned - b.totalAssigned,
      render: (v: number, r: any) => (
        <Tooltip title={`Bấm vào số ${v} để xem chi tiết toàn bộ ${v} nhiệm vụ của ${r.unitName}`}>
          <button
            type="button"
            onClick={() => openDrillDown(r.unitName, 'ALL', 'Tổng số nhiệm vụ được giao', v, r)}
            style={{ 
              fontWeight: 800, 
              fontSize: 14, 
              color: '#0369a1', 
              background: '#f0f9ff',
              border: '1px solid #bae6fd',
              borderRadius: 6,
              padding: '3px 12px',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              minWidth: 42,
              transition: 'all 0.2s ease',
              boxShadow: '0 1px 2px rgba(2,132,199,0.08)'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = '#e0f2fe';
              e.currentTarget.style.transform = 'scale(1.08)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = '#f0f9ff';
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            {v}
          </button>
        </Tooltip>
      )
    },
    {
      title: 'Nhiệm vụ hoàn thành',
      dataIndex: 'completed',
      key: 'completed',
      width: 175,
      align: 'center' as const,
      sorter: (a: any, b: any) => a.completed - b.completed,
      render: (v: number, r: any) => (
        <Tooltip title={`Bấm vào số ${v} để xem chi tiết ${v} nhiệm vụ đã hoàn thành của ${r.unitName}`}>
          <Tag 
            color="success" 
            onClick={() => openDrillDown(r.unitName, 'COMPLETED', 'Nhiệm vụ đã hoàn thành', v, r)}
            style={{ 
              fontWeight: 700, 
              fontSize: 13, 
              padding: '3px 12px', 
              borderRadius: 6, 
              cursor: 'pointer',
              minWidth: 40,
              textAlign: 'center',
              transition: 'all 0.2s ease',
              boxShadow: '0 1px 2px rgba(16,185,129,0.15)'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'scale(1.1)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            {v}
          </Tag>
        </Tooltip>
      )
    },
    {
      title: 'Nhiệm vụ hoàn thành quá hạn',
      dataIndex: 'completedLate',
      key: 'completedLate',
      width: 195,
      align: 'center' as const,
      sorter: (a: any, b: any) => a.completedLate - b.completedLate,
      render: (v: number, r: any) => (
        <Tooltip title={`Bấm vào số ${v} để xem chi tiết ${v} nhiệm vụ hoàn thành quá hạn của ${r.unitName}`}>
          <Tag 
            color="warning" 
            onClick={() => openDrillDown(r.unitName, 'COMPLETED_LATE', 'Nhiệm vụ hoàn thành quá hạn', v, r)}
            style={{ 
              fontWeight: 700, 
              fontSize: 13, 
              padding: '3px 12px', 
              borderRadius: 6, 
              cursor: 'pointer',
              minWidth: 40,
              textAlign: 'center',
              transition: 'all 0.2s ease',
              boxShadow: '0 1px 2px rgba(245,158,11,0.15)'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'scale(1.1)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            {v}
          </Tag>
        </Tooltip>
      )
    },
    {
      title: 'Nhiệm vụ đang thực hiện',
      dataIndex: 'inProgress',
      key: 'inProgress',
      width: 175,
      align: 'center' as const,
      sorter: (a: any, b: any) => a.inProgress - b.inProgress,
      render: (v: number, r: any) => (
        <Tooltip title={`Bấm vào số ${v} để xem chi tiết ${v} nhiệm vụ đang thực hiện của ${r.unitName}`}>
          <Tag 
            color="processing" 
            onClick={() => openDrillDown(r.unitName, 'IN_PROGRESS', 'Nhiệm vụ đang thực hiện', v, r)}
            style={{ 
              fontWeight: 700, 
              fontSize: 13, 
              padding: '3px 12px', 
              borderRadius: 6, 
              cursor: 'pointer',
              minWidth: 40,
              textAlign: 'center',
              transition: 'all 0.2s ease',
              boxShadow: '0 1px 2px rgba(2,132,199,0.15)'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'scale(1.1)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            {v}
          </Tag>
        </Tooltip>
      )
    },
    {
      title: 'Nhiệm vụ quá hạn',
      dataIndex: 'overdue',
      key: 'overdue',
      width: 160,
      align: 'center' as const,
      sorter: (a: any, b: any) => a.overdue - b.overdue,
      render: (v: number, r: any) => (
        <Tooltip title={`Bấm vào số ${v} để xem chi tiết ${v} nhiệm vụ quá hạn chưa hoàn thành của ${r.unitName}`}>
          <Tag 
            color="error" 
            onClick={() => openDrillDown(r.unitName, 'OVERDUE', 'Nhiệm vụ quá hạn chưa hoàn thành', v, r)}
            style={{ 
              fontWeight: 800, 
              fontSize: 13, 
              padding: '3px 12px', 
              borderRadius: 6, 
              cursor: 'pointer',
              minWidth: 40,
              textAlign: 'center',
              transition: 'all 0.2s ease',
              boxShadow: '0 1px 3px rgba(239,68,68,0.25)'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'scale(1.1)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            {v}
          </Tag>
        </Tooltip>
      )
    }
  ];

  // Danh sách nhiệm vụ trong Modal sau khi lọc tìm kiếm
  const filteredModalTasks = useMemo(() => {
    if (!modalSearchText.trim()) return drillDownTasks;
    const q = modalSearchText.toLowerCase().trim();
    return drillDownTasks.filter(t => 
      t.code.toLowerCase().includes(q) || 
      t.title.toLowerCase().includes(q) ||
      t.assignedLeader.toLowerCase().includes(q)
    );
  }, [modalSearchText, drillDownTasks]);

  // Cột hiển thị bảng chi tiết nhiệm vụ trong Modal Drill-down
  const drillDownColumns = [
    {
      title: 'STT',
      key: 'stt',
      width: 50,
      align: 'center' as const,
      render: (_: any, __: any, idx: number) => idx + 1
    },
    {
      title: 'Mã NV',
      dataIndex: 'code',
      key: 'code',
      width: 120,
      render: (c: string) => (
        <span style={{ fontFamily: 'monospace', fontWeight: 600, color: '#0369a1', fontSize: 12 }}>
          {c}
        </span>
      )
    },
    {
      title: 'Tên nhiệm vụ',
      dataIndex: 'title',
      key: 'title',
      render: (t: string, r: TaskItem) => (
        <div>
          <a 
            onClick={() => {
              setDrillDownModalOpen(false);
              onSelectTask(r);
            }}
            style={{ fontWeight: 600, color: '#1e293b', fontSize: 13, display: 'block', lineHeight: 1.4 }}
          >
            {t}
          </a>
          <div style={{ fontSize: 11.5, color: '#64748b', marginTop: 3 }}>
            Lãnh đạo phụ trách: <strong>{r.assignedLeader}</strong>
          </div>
        </div>
      )
    },
    {
      title: 'Hạn xử lý',
      dataIndex: 'deadline',
      key: 'deadline',
      width: 110,
      align: 'center' as const,
      render: (d: string, r: TaskItem) => {
        const isOverdue = r.status === 'QUA_HAN_CHUA_HOAN_THANH' || r.status === 'HOAN_THANH_QUA_HAN';
        return (
          <span style={{ 
            color: isOverdue ? '#dc2626' : '#334155', 
            fontWeight: isOverdue ? 700 : 500,
            fontSize: 12
          }}>
            {d}
          </span>
        );
      }
    },
    {
      title: 'Tiến độ',
      dataIndex: 'progress',
      key: 'progress',
      width: 120,
      render: (p: number, r: TaskItem) => {
        let strokeColor = '#10b981';
        if (r.status === 'QUA_HAN_CHUA_HOAN_THANH') strokeColor = '#ef4444';
        else if (r.status === 'SAP_DEN_HAN') strokeColor = '#f59e0b';
        else if (r.status === 'DANG_XU_LY') strokeColor = '#0284c7';
        return (
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Progress percent={p} size="small" showInfo={false} strokeColor={strokeColor} style={{ flex: 1 }} />
            <span style={{ fontSize: 11.5, fontWeight: 600, color: '#64748b' }}>{p}%</span>
          </div>
        );
      }
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      width: 140,
      align: 'center' as const,
      render: (s: TaskStatus) => {
        if (s === 'DA_HOAN_THANH') return <Tag color="success">Đã hoàn thành</Tag>;
        if (s === 'HOAN_THANH_QUA_HAN') return <Tag color="warning">Hoàn thành quá hạn</Tag>;
        if (s === 'QUA_HAN_CHUA_HOAN_THANH') return <Tag color="error">Quá hạn</Tag>;
        if (s === 'SAP_DEN_HAN') return <Tag color="orange">Sắp đến hạn</Tag>;
        return <Tag color="processing">Đang thực hiện</Tag>;
      }
    },
    {
      title: 'Độ khẩn',
      dataIndex: 'priority',
      key: 'priority',
      width: 95,
      align: 'center' as const,
      render: (p: string) => {
        if (p === 'HOA_TOC') return <Tag color="volcano" style={{ fontWeight: 700 }}>Hỏa tốc</Tag>;
        if (p === 'KHAN') return <Tag color="magenta" style={{ fontWeight: 600 }}>Khẩn</Tag>;
        return <Tag color="default">Thường</Tag>;
      }
    },
    {
      title: 'Chi tiết',
      key: 'action',
      width: 85,
      align: 'center' as const,
      render: (_: any, r: TaskItem) => (
        <Button
          size="small"
          type="primary"
          ghost
          icon={<Eye size={12} />}
          onClick={() => {
            setDrillDownModalOpen(false);
            onSelectTask(r);
          }}
          style={{ fontSize: 12, borderRadius: 4 }}
        >
          Xem
        </Button>
      )
    }
  ];

  const dashboardTabs = [
    {
      key: 'so',
      label: (
        <span style={{ fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
          <Landmark size={15} color="#0284c7" /> 1. Các Sở & Ban ngành cấp tỉnh ({departmentStats.length} đơn vị)
        </span>
      ),
      children: (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12, flexWrap: 'wrap', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <Segmented
                value={deptSubFilter}
                onChange={(val: any) => {
                  setDeptSubFilter(val);
                  setDeptPagination(prev => ({ ...prev, current: 1 }));
                }}
                options={[
                  { value: 'ALL', label: `Tất cả (${departmentStats.length})` },
                  { value: '10_DEPTS', label: `10 Sở chuyên môn của tỉnh (10)` },
                  { value: 'AGENCIES', label: `Ban và cơ quan thuộc tỉnh (${departmentStats.filter(d => d.groupType === 'AGENCIES').length})` }
                ]}
                style={{ background: '#f1f5f9', fontWeight: 600, fontSize: 12.5 }}
              />
              <Input
                prefix={<Search size={14} color="#94a3b8" />}
                placeholder="Tìm theo tên Sở, Ban, Ngành..."
                value={deptSearchText}
                onChange={e => {
                  setDeptSearchText(e.target.value);
                  setDeptPagination(prev => ({ ...prev, current: 1 }));
                }}
                allowClear
                style={{ width: 280, borderRadius: 6 }}
              />
            </div>
            <div style={{ fontSize: 12, color: '#64748b' }}>
              Hiển thị <strong>{filteredDeptStats.length}</strong> / {departmentStats.length} đơn vị cấp tỉnh · <em>Tích vào các con số để xem chi tiết danh sách nhiệm vụ</em>
            </div>
          </div>
          <Table
            dataSource={filteredDeptStats}
            columns={unitColumns(true, deptPagination)}
            rowKey="key"
            pagination={{ 
              current: deptPagination.current,
              pageSize: deptPagination.pageSize,
              showSizeChanger: true, 
              pageSizeOptions: ['10', '20', '30'],
              onChange: (current, pageSize) => setDeptPagination({ current, pageSize })
            }}
            size="small"
            bordered
            scroll={{ x: 900 }}
          />
        </div>
      )
    },
    {
      key: 'phuong',
      label: (
        <span style={{ fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
          <Building2 size={15} color="#059669" /> 2. Các UBND Phường & Xã ({wardStats.length} đơn vị cơ sở)
        </span>
      ),
      children: (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12, flexWrap: 'wrap', gap: 8 }}>
            <Input
              prefix={<Search size={14} color="#94a3b8" />}
              placeholder="Tìm kiếm theo tên Phường, Xã..."
              value={wardSearchText}
              onChange={e => {
                setWardSearchText(e.target.value);
                setWardPagination(prev => ({ ...prev, current: 1 }));
              }}
              allowClear
              style={{ width: 340, borderRadius: 6 }}
            />
            <div style={{ fontSize: 12, color: '#64748b' }}>
              Hiển thị <strong>{filteredWardStats.length}</strong> / {wardStats.length} đơn vị cơ sở (đầy đủ 104 xã, phường) · <em>Tích vào các con số để xem chi tiết danh sách nhiệm vụ</em>
            </div>
          </div>
          <Table
            dataSource={filteredWardStats}
            columns={unitColumns(false, wardPagination)}
            rowKey="key"
            pagination={{ 
              current: wardPagination.current,
              pageSize: wardPagination.pageSize,
              showSizeChanger: true, 
              pageSizeOptions: ['10', '20', '50', '104'],
              onChange: (current, pageSize) => setWardPagination({ current, pageSize })
            }}
            size="small"
            bordered
            scroll={{ x: 900 }}
          />
        </div>
      )
    }
  ];

  return (
    <div>
      {/* Executive Summary Banner */}
      <div style={{ marginBottom: 14 }}>
        <ExecutiveBanner onActionClick={onGoToUrgentMode} />
      </div>

      {/* 4 KPI Chính (Hàng 1 - Nổi bật, rộng rãi, click mở danh sách) */}
      <div className="kpi-grid-4" style={{ marginBottom: 10 }}>
        <KPICard
          title="Tổng nhiệm vụ"
          value={stats.total}
          icon={<Layers size={18} />}
          iconBg="#E8F2FB"
          iconColor="#1769AA"
          subText="Nhiệm vụ UBND tỉnh giao"
          onClick={() => navigate('/nhiem-vu/can-xu-ly')}
        />
        <KPICard
          title="Đã hoàn thành"
          value={stats.completedTotal}
          icon={<CheckCircle2 size={18} />}
          iconBg="#ecfdf5"
          iconColor="#159A75"
          subText={`Đạt ${stats.completionRate}%`}
          trendText="↑ +4,2%"
          trendColor="#159A75"
          onClick={() => navigate('/nhiem-vu/da-hoan-thanh')}
        />
        <KPICard
          title="Đang thực hiện"
          value={stats.inProgress}
          icon={<Clock size={18} />}
          iconBg="#f0f9ff"
          iconColor="#0284c7"
          subText="Trong hạn quy định"
          onClick={() => navigate('/nhiem-vu/dang-giai-quyet')}
        />
        <KPICard
          title="Quá hạn chưa hoàn thành"
          value={stats.overduePending}
          valueColor="#D64545"
          icon={<AlertTriangle size={18} />}
          iconBg="#fef2f2"
          iconColor="#D64545"
          subText="Cần chỉ đạo đôn đốc gấp"
          trendText="↑ Cần xử lý"
          trendColor="#D64545"
          highlight
          onClick={() => navigate('/nhiem-vu/dang-giai-quyet-qua-han')}
        />
      </div>

      {/* 3 KPI Hỗ trợ (Hàng 2 - Gọn gàng, bổ trợ thông tin) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10, marginBottom: 16 }}>
        <KPICard
          title="Sắp đến hạn"
          value={stats.nearDeadline}
          valueColor="#D99A25"
          icon={<Calendar size={16} />}
          iconBg="#fffbeb"
          iconColor="#D99A25"
          subText="Trong 3-5 ngày tới"
          onClick={() => navigate('/nhiem-vu/can-xu-ly')}
        />
        <KPICard
          title="Chờ phê duyệt"
          value={stats.awaitingApproval}
          icon={<Hourglass size={16} />}
          iconBg="#faf5ff"
          iconColor="#8b5cf6"
          subText="Đã nộp báo cáo kết quả"
          onClick={() => navigate('/nhiem-vu/can-xu-ly')}
        />
        <KPICard
          title="Chưa giao xử lý"
          value={stats.unassigned}
          icon={<FolderCheck size={16} />}
          iconBg="#f1f5f9"
          iconColor="#64748b"
          subText="Chờ phân công cán bộ"
        />
      </div>

      {/* Middle Row of 3 Blocks: Cơ cấu tiến độ | Xu hướng thực hiện | Đơn vị cần tập trung */}
      <Row gutter={[14, 14]} style={{ marginBottom: 16 }}>
        {/* Block 1: Cơ cấu tiến độ nhiệm vụ */}
        <Col xs={24} lg={8}>
          <div className="gov-card" style={{ height: '100%', minHeight: 330 }}>
            <div className="gov-card-header">
              <span className="gov-card-title">Cơ cấu tiến độ nhiệm vụ</span>
              <Select
                defaultValue="status"
                size="small"
                style={{ width: 130 }}
                options={[{ value: 'status', label: 'Theo trạng thái' }]}
              />
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', height: 240 }}>
              {/* Donut Chart with Center Text */}
              <div style={{ position: 'relative', width: '55%', height: '100%' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={donutData}
                      cx="50%"
                      cy="50%"
                      innerRadius={46}
                      outerRadius={72}
                      paddingAngle={2}
                      dataKey="value"
                      label={({ percentage }: any) => percentage}
                      labelLine={false}
                    >
                      {donutData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <RechartsTooltip />
                  </PieChart>
                </ResponsiveContainer>
                {/* Center Label */}
                <div style={{ 
                  position: 'absolute', 
                  top: '50%', 
                  left: '50%', 
                  transform: 'translate(-50%, -50%)', 
                  textAlign: 'center',
                  pointerEvents: 'none'
                }}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: '#0f172a', lineHeight: 1.1 }}>124</div>
                  <div style={{ fontSize: 11, color: '#64748b' }}>nhiệm vụ</div>
                </div>
              </div>

              {/* Legend with exact numbers & percentages matching image */}
              <div style={{ width: '45%', display: 'flex', flexDirection: 'column', gap: 10, paddingLeft: 6 }}>
                {donutData.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ width: 8, height: 8, borderRadius: 2, background: item.color }} />
                      <span style={{ color: '#475569' }}>{item.name}</span>
                    </div>
                    <span style={{ fontWeight: 700, color: '#0f172a' }}>{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Col>

        {/* Block 2: Xu hướng thực hiện nhiệm vụ */}
        <Col xs={24} lg={8}>
          <div className="gov-card" style={{ height: '100%', minHeight: 330 }}>
            <div className="gov-card-header">
              <span className="gov-card-title">Xu hướng thực hiện nhiệm vụ</span>
              <Select
                defaultValue="6m"
                size="small"
                style={{ width: 130 }}
                options={[{ value: '6m', label: '6 tháng gần nhất' }]}
              />
            </div>
            <div style={{ height: 240 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={trendData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <RechartsTooltip />
                  <Bar dataKey="assigned" name="Được giao" fill="#0284c7" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="completed" name="Hoàn thành" fill="#10b981" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="nearDeadline" name="Sắp đến hạn" fill="#f59e0b" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="overdue" name="Quá hạn" fill="#ef4444" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
              {/* Custom bottom legend matching image */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: 14, marginTop: 4, fontSize: 11 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <span style={{ width: 8, height: 8, background: '#0284c7', borderRadius: 2 }} /> Được giao
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <span style={{ width: 8, height: 8, background: '#10b981', borderRadius: 2 }} /> Hoàn thành
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <span style={{ width: 8, height: 8, background: '#f59e0b', borderRadius: 2 }} /> Sắp đến hạn
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <span style={{ width: 8, height: 8, background: '#ef4444', borderRadius: 2 }} /> Quá hạn
                </span>
              </div>
            </div>
          </div>
        </Col>

        {/* Block 3: Đơn vị cần tập trung chỉ đạo */}
        <Col xs={24} lg={8}>
          <div className="gov-card" style={{ height: '100%', minHeight: 330 }}>
            <div className="gov-card-header">
              <span className="gov-card-title">Đơn vị cần tập trung chỉ đạo</span>
              <Tag color="red" style={{ borderRadius: 10, fontSize: 11, fontWeight: 600 }}>Cảnh báo chậm</Tag>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {focusUnits.map((u) => (
                <div 
                  key={u.stt}
                  onClick={() => onSelectDepartmentFilter(u.name)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '8px 12px',
                    borderRadius: 6,
                    background: '#f8fafc',
                    border: '1px solid #eef2f6',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ 
                      width: 22, 
                      height: 22, 
                      borderRadius: '50%', 
                      background: u.stt <= 2 ? '#ef4444' : '#f59e0b', 
                      color: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 11,
                      fontWeight: 700
                    }}>
                      {u.stt}
                    </div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: '#1e293b' }}>{u.name}</div>
                      <div style={{ fontSize: 11.5, color: '#64748b' }}>
                        Tổng số: {u.total} | Đang làm: {u.inProgress}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ 
                      padding: '2px 8px', 
                      borderRadius: 12, 
                      background: u.pillColor, 
                      color: u.textColor,
                      fontWeight: 700,
                      fontSize: 11
                    }}>
                      {u.overdue} quá hạn
                    </span>
                    <ChevronRight size={14} color="#94a3b8" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Col>
      </Row>
      {/* KHỐI BỔ SUNG THEO YÊU CẦU: Bảng Dashboard theo dõi tiến độ: 1 Tab Sở, 1 Tab Phường */}
      <div className="gov-card" style={{ marginBottom: 16 }}>
        <div className="gov-card-header">
          <div>
            <span className="gov-card-title">Theo dõi tiến độ thực hiện nhiệm vụ theo đơn vị</span>
            <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>
              Thống kê 5 chỉ tiêu cốt lõi: Tổng số nhiệm vụ giao; Nhiệm vụ hoàn thành; Hoàn thành quá hạn; Đang thực hiện; Quá hạn
            </div>
          </div>
        </div>

        <Tabs 
          items={dashboardTabs} 
          defaultActiveKey="so" 
          type="card"
          style={{ marginTop: 4 }}
        />
      </div>

      {/* Bottom Section: Danh sách nhiệm vụ nổi bật cần quan tâm */}
      <div className="gov-card">
        <div className="gov-card-header">
          <span className="gov-card-title">Danh sách nhiệm vụ nổi bật cần quan tâm</span>
          <a onClick={onGoToUrgentMode} style={{ fontSize: 12.5, fontWeight: 600, color: '#0b74e5', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            Xem tất cả <ChevronRight size={13} />
          </a>
        </div>

        <Table
          dataSource={featuredTasks}
          columns={tableColumns}
          rowKey="id"
          pagination={false}
          size="middle"
          bordered
          scroll={{ x: 950 }}
        />
      </div>

      {/* MODAL CHI TIẾT NHIỆM VỤ KHI TÍCH VÀO CON SỐ THỐNG KÊ */}
      <Modal
        title={
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingRight: 32, gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ 
                width: 36, 
                height: 36, 
                borderRadius: 8, 
                background: '#e0f2fe', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: '#0284c7' 
              }}>
                <FileText size={20} />
              </div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 700, color: '#0f172a' }}>
                  Danh sách nhiệm vụ chi tiết: {drillDownUnit}
                </div>
                <div style={{ fontSize: 12.5, color: '#64748b', fontWeight: 400 }}>
                  Chỉ tiêu: <strong style={{ color: '#0284c7' }}>{drillDownCategoryLabel}</strong> · Số lượng: <strong style={{ color: '#ef4444' }}>{drillDownTasks.length}</strong> nhiệm vụ
                </div>
              </div>
            </div>
            <Tag 
              color={
                drillDownCategory === 'OVERDUE' ? 'error' :
                drillDownCategory === 'COMPLETED' ? 'success' :
                drillDownCategory === 'COMPLETED_LATE' ? 'warning' :
                drillDownCategory === 'IN_PROGRESS' ? 'processing' : 'blue'
              }
              style={{ fontSize: 12, padding: '4px 10px', borderRadius: 4, fontWeight: 600 }}
            >
              {drillDownCategoryLabel}
            </Tag>
          </div>
        }
        open={drillDownModalOpen}
        onCancel={() => setDrillDownModalOpen(false)}
        width={1050}
        footer={[
          <Button key="close" type="primary" onClick={() => setDrillDownModalOpen(false)}>
            Đóng
          </Button>
        ]}
        style={{ top: 20 }}
      >
        <div style={{ marginBottom: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
          <Input 
            prefix={<Search size={14} color="#94a3b8" />}
            placeholder="Tìm theo mã hoặc tên nhiệm vụ trong danh sách..."
            value={modalSearchText}
            onChange={e => setModalSearchText(e.target.value)}
            allowClear
            style={{ width: 380, borderRadius: 6 }}
          />
          <div style={{ fontSize: 12, color: '#64748b' }}>
            Hiển thị <strong>{filteredModalTasks.length}</strong> / {drillDownTasks.length} nhiệm vụ
          </div>
        </div>

        <Table
          dataSource={filteredModalTasks}
          columns={drillDownColumns}
          rowKey="id"
          pagination={{ pageSize: 8, showSizeChanger: true, pageSizeOptions: ['8', '15', '30'] }}
          size="middle"
          bordered
          locale={{ emptyText: 'Không có nhiệm vụ nào thuộc nhóm này' }}
        />
      </Modal>
    </div>
  );
};
