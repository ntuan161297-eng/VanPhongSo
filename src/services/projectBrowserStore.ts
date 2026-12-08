import type { ProjectSnapshot } from './projectRegistry';

const databaseName = 'van-phong-so-du-an';
const storeName = 'du-an-trong-diem';
const mainKey = 'danh-muc';
const website = 'https://van-phong-so-seven.vercel.app';

export interface BrowserProjectData {
  snapshot: ProjectSnapshot;
  publication?: string;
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
