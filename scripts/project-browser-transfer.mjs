import { randomBytes } from 'node:crypto';

const website = 'https://van-phong-so-seven.vercel.app';

export function serveProjectBrowserTransfer(response) {
  const scriptNonce = randomBytes(16).toString('base64');
  response.writeHead(200, {
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': 'no-store',
    'Referrer-Policy': 'no-referrer',
    'X-Content-Type-Options': 'nosniff',
    'Content-Security-Policy': `default-src 'none'; script-src 'nonce-${scriptNonce}'; connect-src 'self'; frame-ancestors 'none'`,
  }).end(`<!doctype html>
<html lang="vi"><meta charset="utf-8"><title>Nạp danh mục dự án</title>
<main><h1>Nạp danh mục dự án</h1><p id="status" role="status">Đang kết nối với Văn phòng số…</p></main>
<script nonce="${scriptNonce}">
  const destination = ${JSON.stringify(website)};
  const opener = window.opener;
  const token = location.hash.slice(1);
  const status = document.getElementById('status');
  if (!opener || !/^[a-f0-9-]{36}$/.test(token)) {
    status.textContent = 'Mở chức năng nạp dữ liệu từ trang Văn phòng số.';
  } else {
    async function receive(event) {
      if (event.origin !== destination || event.source !== opener || event.data?.type !== 'project-copy-request' || event.data.token !== token) return;
      removeEventListener('message', receive);
      try {
        const response = await fetch('/api/projects');
        if (!response.ok) throw new Error('Chưa đọc được danh mục dự án trên máy này.');
        const snapshot = await response.json();
        const documents = new Map();
        for (const project of snapshot.projects) {
          for (const document of project.documents) {
            if (!document.storageId || documents.has(document.storageId)) continue;
            const path = '/api/projects/documents/' + encodeURIComponent(project.id) + '/' + encodeURIComponent(document.id);
            documents.set(document.storageId, fetch(path).then(result => {
              if (!result.ok) throw new Error('Không đọc được tệp đính kèm trên máy này.');
              return result.blob();
            }));
          }
        }
        const attachments = Object.fromEntries(await Promise.all([...documents].map(async ([id, file]) => [id, await file])));
        opener.postMessage({ type: 'project-copy-data', token, snapshot, attachments }, destination);
        status.textContent = 'Đã chuyển danh mục dự án sang trang Văn phòng số.';
      } catch (error) {
        opener.postMessage({ type: 'project-copy-error', token, message: error.message }, destination);
        status.textContent = error.message;
      }
    }
    addEventListener('message', receive);
    opener.postMessage({ type: 'project-copy-ready', token }, destination);
  }
</script></html>`);
}
