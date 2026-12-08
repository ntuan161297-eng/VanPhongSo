import { useState } from 'react';
import { Alert, Button } from 'antd';
import { Download } from 'lucide-react';
import { importProjectsFromThisDevice } from '../../services/projectRegistry';

export function ProjectBrowserImport({ error }: { error: string | null }) {
  const [importing, setImporting] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);

  async function importData() {
    setImporting(true);
    setImportError(null);
    try {
      await importProjectsFromThisDevice();
    } catch (error) {
      setImportError(error instanceof Error ? error.message : 'Không nạp được dữ liệu dự án.');
    } finally {
      setImporting(false);
    }
  }

  return <Alert className="sn-status-message" type={importError ? 'error' : 'info'} showIcon
    message={importError || error || 'Trình duyệt này chưa có danh mục dự án.'}
    description="Nạp danh mục từ Văn phòng số đang chạy trên máy này. Hồ sơ, tệp đính kèm và các chỉnh sửa trên bản web được lưu trong trình duyệt đang dùng."
    action={<Button type="primary" icon={<Download size={15} />} onClick={() => void importData()} loading={importing}>Nạp dữ liệu từ máy này</Button>} />;
}
