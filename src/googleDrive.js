import PizZip from 'pizzip';
import Docxtemplater from 'docxtemplater';

const GIS_SCRIPT_URL = atob('aHR0cHM6Ly9hY2NvdW50cy5nb29nbGUuY29tL2dzaS9jbGllbnQ=');
const DRIVE_FILES_API = atob('aHR0cHM6Ly93d3cuZ29vZ2xlYXBpcy5jb20vZHJpdmUvdjMvZmlsZXM=');
const DRIVE_UPLOAD_API = atob('aHR0cHM6Ly93d3cuZ29vZ2xlYXBpcy5jb20vdXBsb2FkL2RyaXZlL3YzL2ZpbGVzP3VwbG9hZFR5cGU9bXVsdGlwYXJ0');
const USERINFO_API = atob('aHR0cHM6Ly93d3cuZ29vZ2xlYXBpcy5jb20vb2F1dGgyL3YzL3VzZXJpbmZv');
const AUTH_SCOPE = atob('aHR0cHM6Ly93d3cuZ29vZ2xlYXBpcy5jb20vYXV0aC91c2VyaW5mby5lbWFpbA==');
const DRIVE_SCOPES = [
  atob('aHR0cHM6Ly93d3cuZ29vZ2xlYXBpcy5jb20vYXV0aC9kcml2ZS5maWxl'),
  atob('aHR0cHM6Ly93d3cuZ29vZ2xlYXBpcy5jb20vYXV0aC9kcml2ZS5tZXRhZGF0YS5yZWFkb25seQ=='),
].join(' ');

function loadGoogleScript() {
  return new Promise((resolve, reject) => {
    if (window.google?.accounts?.oauth2) return resolve();
    const script = document.createElement('script');
    script.src = GIS_SCRIPT_URL;
    script.async = true;
    script.defer = true;
    script.onload = resolve;
    script.onerror = () => reject(new Error('Не удалось загрузить скрипт Google'));
    document.head.appendChild(script);
  });
}

export async function getSubfolders(token, parentId = 'root') {
  const q = encodeURIComponent(
    `'${parentId}' in parents and mimeType='application/vnd.google-apps.folder' and trashed=false`
  );
  const url = `${DRIVE_FILES_API}?q=${q}&fields=files(id,name)&orderBy=name`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error?.message || 'Ошибка загрузки папок');
  return json.files || [];
}


export async function authorizeAndGetFolders() {
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
  if (!clientId) throw new Error('Не найден VITE_GOOGLE_CLIENT_ID в .env');
  await loadGoogleScript();

  return new Promise((resolve, reject) => {
    const tokenClient = window.google.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: DRIVE_SCOPES,
      callback: async (res) => {
        if (res.error) return reject(new Error(res.error));
        try {
          const token = res.access_token;
          const folders = await getSubfolders(token, 'root');
          resolve({ token, folders });
        } catch (err) {
          reject(err);
        }
      },
    });
    tokenClient.requestAccessToken();
  });
}

async function buildDocxBlob(templateName, data) {
  const response = await fetch(`/templates/${templateName}`);
  if (!response.ok) throw new Error(`Шаблон ${templateName} не найден`);
  const content = await response.arrayBuffer();
  const zip = new PizZip(content);
  const doc = new Docxtemplater(zip, { paragraphLoop: true, linebreaks: true });
  doc.render(data);
  return doc.getZip().generate({
    type: 'blob',
    mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  });
}

async function createSubfolder(token, folderName, parentId) {
  const body = { name: folderName, mimeType: 'application/vnd.google-apps.folder' };
  if (parentId) body.parents = [parentId];
  const res = await fetch(DRIVE_FILES_API, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error?.message || 'Ошибка создания папки');
  return json.id;
}

export async function uploadPackage(token, parentFolderId, createSub, formData, onStatus) {
  const safeNum = (formData.actNumber || formData.docNumber || 'б-н').replace(/\//g, '-');
  const clientLabel = formData.clientShortName || 'Заказчик';
  const subName = `${clientLabel}_№${safeNum}`;
  
  let targetFolderId = parentFolderId;
  if (createSub || !parentFolderId) {
    onStatus('Создание папки...');
    targetFolderId = await createSubfolder(token, subName, parentFolderId);
  }

  const files = [
    { tpl: 'contract.docx', out: `Договор_${(formData.docNumber || 'б-н').replace(/\//g, '-')}.docx` },
    { tpl: 'protocol.docx', out: `Протокол_${safeNum}.docx` },
    { tpl: 'act.docx', out: `Акт_${safeNum}.docx` },
  ];

  for (const f of files) {
    onStatus(`Загрузка: ${f.out}...`);
    const blob = await buildDocxBlob(f.tpl, formData);
    const metadata = { name: f.out, ...(targetFolderId ? { parents: [targetFolderId] } : {}) };
    const form = new FormData();
    form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
    form.append('file', blob);

    const res = await fetch(DRIVE_UPLOAD_API, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: form,
    });
    if (!res.ok) throw new Error(`Ошибка загрузки ${f.out}`);
  }
}
export async function loginWithGoogle() {
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
  const allowedEmail = (import.meta.env.VITE_ALLOWED_EMAIL || '').trim().toLowerCase();
  if (!clientId || !allowedEmail) throw new Error('Не заданы настройки доступа в .env');
  await loadGoogleScript();

  return new Promise((resolve, reject) => {
    const client = window.google.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: AUTH_SCOPE,
      callback: async (res) => {
        if (res.error) return reject(new Error(res.error));
        const r = await fetch(USERINFO_API, {
          headers: { Authorization: `Bearer ${res.access_token}` },
        });
        const profile = await r.json();
        if ((profile.email || '').toLowerCase() !== allowedEmail) {
          return reject(new Error(`Доступ закрыт для ${profile.email || 'неизвестного аккаунта'}`));
        }
        resolve(profile.email);
      },
    });
    client.requestAccessToken();
  });
}
