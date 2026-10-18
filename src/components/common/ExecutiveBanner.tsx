import React from 'react';
import { Button } from 'antd';
import { Clock, FileText, ArrowRight } from 'lucide-react';

interface ExecutiveBannerProps {
  title?: string;
  summary?: string;
  urgentNotice?: string;
  actionText?: string;
  onActionClick?: () => void;
  updateTime?: string;
  metrics?: Array<{ label: string; value: string | number; subValue?: string; color?: string }>;
}

export const ExecutiveBanner: React.FC<ExecutiveBannerProps> = ({
  title = "Tình hình thực hiện nhiệm vụ UBND tỉnh giao",
  summary = "Toàn tỉnh hiện có 124 nhiệm vụ được giao. Tỷ lệ hoàn thành đạt 29,8%. Hiện còn 28 nhiệm vụ quá hạn chưa hoàn thành, tập trung tại một số Sở, Ban, Ngành và đơn vị cần đôn đốc, chỉ đạo.",
  actionText = "Xem chi tiết",
  onActionClick,
  updateTime = "08:30 10/10/2026",
  metrics
}) => {
  // 4 metrics exactly matching screenshot: 124 | 37 (29,8%) | 28 | 12 (3-5 ngày)
  const displayMetrics = metrics || [
    { label: 'Tổng nhiệm vụ', value: '124', color: '#0b74e5' },
    { label: 'Đã hoàn thành', value: '37', subValue: '29,8%', color: '#10b981' },
    { label: 'Quá hạn chưa hoàn thành', value: '28', color: '#ef4444' },
    { label: 'Sắp đến hạn', value: '12', subValue: '(3-5 ngày)', color: '#f59e0b' }
  ];

  return (
    <div className="fresh-executive-banner">
      <div className="fresh-executive-banner-content">
        {/* Left Side: Document Icon + Title + Summary + Button */}
        <div className="fresh-executive-banner-left">
          {/* Blue Document Icon Box */}
          <div style={{ 
            width: 44, 
            height: 44, 
            borderRadius: 8, 
            background: '#e0effe', 
            color: '#0b74e5', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            flexShrink: 0
          }}>
            <FileText size={24} />
          </div>

          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
              <h3 style={{ fontSize: 15.5, fontWeight: 700, margin: 0, color: '#0f172a' }}>
                {title}
              </h3>
              <span style={{ fontSize: 11.5, color: '#64748b', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <Clock size={12} /> Cập nhật lúc {updateTime}
              </span>
            </div>

            <p style={{ fontSize: 12.5, color: '#475569', margin: '0 0 10px 0', lineHeight: 1.55, maxWidth: 620 }}>
              {summary}
            </p>

            <Button
              type="default"
              size="small"
              onClick={onActionClick}
              style={{
                borderRadius: 16,
                fontSize: 11.5,
                color: '#0b74e5',
                borderColor: '#93c5fd',
                background: '#ffffff',
                fontWeight: 600,
                padding: '2px 14px',
                height: 26,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4
              }}
            >
              {actionText} <ArrowRight size={12} />
            </Button>
          </div>
        </div>

        {/* Center: Hung Yen Historic Landmark Photo with Soft Feathered Edge Fade ("Hình ảnh mờ") */}
        <div className="fresh-executive-banner-photo">
          <img 
            src="/assets/pho_hien_gate.jpg" 
            alt="Chùa Chuông / Văn Miếu Xích Đằng Phố Hiến"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 40%',
              maskImage: 'linear-gradient(to right, transparent 0%, black 16%, black 84%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 16%, black 84%, transparent 100%)',
              filter: 'contrast(1.08) brightness(1.02) saturate(0.96)',
              borderRadius: 6
            }}
          />
        </div>

        {/* Right Side: 4 Executive KPI Numbers - Căn chỉnh lưới chuẩn xác, thẳng hàng tuyệt đối */}
        <div className="fresh-executive-metrics-grid">
          {displayMetrics.map((m, idx) => (
            <div 
              key={idx} 
              className="fresh-metric-item"
            >
              {/* Dòng 1: Con số chính */}
              <div 
                className="fresh-metric-value"
                style={{ 
                  color: m.color || '#0f172a'
                }}
              >
                {typeof m.value === 'string' && m.value.endsWith(' tỷ') ? (
                  <span style={{ display: 'inline-flex', alignItems: 'baseline', gap: 3 }}>
                    <span>{m.value.replace(' tỷ', '')}</span>
                    <span className="fresh-metric-unit" style={{ fontSize: '0.65em', fontWeight: 600, opacity: 0.85 }}>tỷ</span>
                  </span>
                ) : (
                  m.value
                )}
              </div>

              {/* Dòng 2: Nhãn mô tả */}
              <div className="fresh-metric-label">
                {m.label}
              </div>

              {/* Dòng 3: Tỷ lệ % / Ghi chú phụ */}
              <div 
                className="fresh-metric-sub"
                style={{ 
                  color: m.color || '#10b981'
                }}
              >
                {m.subValue ? m.subValue : <span style={{ visibility: 'hidden' }}>-</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
