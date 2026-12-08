import type { ProjectSnapshot } from './projectRegistry';

const databaseName = 'van-phong-so-du-an';
const storeName = 'du-an-trong-diem';
const mainKey = 'danh-muc';
const loopback = 'http://127.0.0.1:5173';
const website = 'https://van-phong-so-seven.vercel.app';

export interface BrowserProjectData {
  snapshot: ProjectSnapshot;
  attachments: Record<string, Blob>;
}

export function isProjectWebHost() {
  return typeof window !== 'undefined' && window.location.origin === website;
}

function openDatabase() {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(databaseName, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(storeName);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function readBrowserProjectData() {
  const database = await openDatabase();
  try {
    return await new Promise<BrowserProjectData | undefined>((resolve, reject) => {
      const request = database.transaction(storeName).objectStore(storeName).get(mainKey);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  } finally {
    database.close();
  }
}

export async function writeBrowserProjectData(update: (current?: BrowserProjectData) => BrowserProjectData) {
  const database = await openDatabase();
  try {
    return await new Promise<BrowserProjectData>((resolve, reject) => {
      const transaction = database.transaction(storeName, 'readwrite');
      const store = transaction.objectStore(storeName);
      let data: BrowserProjectData;
      let error: unknown;
      const request = store.get(mainKey);
      request.onsuccess = () => {
        try {
          data = update(request.result);
          store.put(data, mainKey);
        } catch (cause) {
          error = cause;
          transaction.abort();
        }
      };
      transaction.oncomplete = () => resolve(data);
      transaction.onabort = () => reject(error ?? transaction.error ?? new Error('Không lưu được dữ liệu dự án trong trình duyệt.'));
    });
  } finally {
    database.close();
  }
}

function validateTransfer(data: BrowserProjectData) {
  if (data?.snapshot?.version !== 1 || !Array.isArray(data.snapshot.projects) || !Number.isInteger(data.snapshot.revision)
    || typeof data.snapshot.importedAt !== 'string' || !data.attachments) {
    throw new Error('Gói dữ liệu dự án không đúng định dạng.');
  }
  if (data.snapshot.projects.some(project => !Array.isArray(project.documents) || project.documents.some(document =>
    document.storageId && !(data.attachments[document.storageId] instanceof Blob)))) {
    throw new Error('Gói dữ liệu dự án còn thiếu tệp đính kèm.');
  }
  return data;
}

export function receiveBrowserProjectData() {
  if (!isProjectWebHost()) return Promise.reject(new Error('Chức năng nạp dữ liệu dành cho bản web.'));
  const token = crypto.randomUUID();
  const popup = window.open(`${loopback}/api/projects/browser-transfer#${token}`, '_blank', 'popup,width=540,height=300');
  if (!popup) return Promise.reject(new Error('Hãy cho phép cửa sổ bật lên để nạp dữ liệu từ máy này.'));

  return new Promise<BrowserProjectData>((resolve, reject) => {
    function cleanup() {
      window.clearTimeout(timeout);
      window.removeEventListener('message', receive);
      popup.close();
    }
    function receive(event: MessageEvent) {
      if (event.origin !== loopback || event.source !== popup || event.data?.token !== token) return;
      switch (event.data.type) {
        case 'project-copy-ready':
          popup.postMessage({ type: 'project-copy-request', token }, loopback);
          break;
        case 'project-copy-data':
          cleanup();
          try { resolve(validateTransfer(event.data)); } catch (error) { reject(error); }
          break;
        case 'project-copy-error':
          cleanup();
          reject(new Error(event.data.message || 'Không nạp được dữ liệu từ máy này.'));
      }
    }
    const timeout = window.setTimeout(() => {
      cleanup();
      reject(new Error('Không kết nối được Văn phòng số trên máy này. Hãy bật ứng dụng cục bộ và thử lại.'));
    }, 15000);
    window.addEventListener('message', receive);
  });
}
