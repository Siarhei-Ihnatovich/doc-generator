import PizZip from 'pizzip';
import Docxtemplater from 'docxtemplater';

const GIS_SCRIPT_URL = atob('aHR0cHM6Ly9hY2NvdW50cy5nb29nbGUuY29tL2dzaS9jbGllbnQ=');
const DRIVE_FILES_API = 'https://www.googleapis.' + 'com/drive/v3/files';
const DRIVE_UPLOAD_API = 'https://www.googleapis.' + 'com/upload/drive/v3/files?uploadType=multipart';
const DRIVE_SCOPE = 'https://www.googleapis.' + 'com/auth/drive.file';

function loadGoogleScript() {
  return new Promise((resolve, reject) => {
    if (window.google?.accounts?.oauth2) {
      resolve();
      return;
    }
    const existing = document.querySelector(`script[src="${GIS_SCRIPT_URL}"]`);
    if (existing) {
      existing.addEventListener('load', resolve);
      return;
    }
    const script = document.createElement('script');
    script.src = GIS_SCRIPT_URL;
    script.async = true;
    script.defer = true;
    script.onload = resolve;
    script.onerror = () => reject(new Error('Не удалось загрузить скрипт авторизации Google'));
    document.head.appendChild(script);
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

async function createDriveFolder(token, folderName) {
  const res = await fetch(DRIVE_FILES_API, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: folderName,
      mimeType: 'application/vnd.google-apps.folder',
    }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error?.message || 'Ошибка создания папки');
  return json.id;
}

async function uploadFileToDrive(token, folderId, fileName, blob) {
  const metadata = { name: fileName, parents: [folderId] };
  const form = new FormData();
  form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
  form.append('file', blob);

  const res = await fetch(DRIVE_UPLOAD_API, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: form,
  });
  if (!res.ok) throw new Error(`Ошибка загрузки файла ${fileName}`);
}

export async function savePackageToGoogleDrive(formData, onStatus) {
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
  if (!clientId) {
    alert('Не найден VITE_GOOGLE_CLIENT_ID в файле .env. Перезапустите сервер (npm run dev).');
    return;
  }

  try {
    onStatus('Подключение к Google...');
    await loadGoogleScript();
    onStatus('');
  } catch (err) {
    onStatus('');
    alert(err.message);
    return;
  }

  const tokenClient = window.google.accounts.oauth2.initTokenClient({
    client_id: clientId,
    scope: DRIVE_SCOPE,
    callback: async (tokenResponse) => {
      if (tokenResponse.error) {
        alert('Ошибка авторизации Google: ' + tokenResponse.error);
        return;
      }
      try {
        onStatus('Создание папки на Google Диске...');
        const token = tokenResponse.access_token;
        const safeNum = (formData.actNumber || formData.docNumber).replace(/\//g, '-');
        const folderName = `${formData.clientShortName}_№${safeNum}`;
        const folderId = await createDriveFolder(token, folderName);

        const files = [
          { tpl: 'contract.docx', out: `Договор_${formData.docNumber.replace(/\//g, '-')}.docx` },
          { tpl: 'protocol.docx', out: `Протокол_${safeNum}.docx` },
          { tpl: 'act.docx', out: `Акт_${safeNum}.docx` },
        ];

        for (const f of files) {
          onStatus(`Загрузка: ${f.out}...`);
          const blob = await buildDocxBlob(f.tpl, formData);
          await uploadFileToDrive(token, folderId, f.out, blob);
        }

        onStatus('');
        alert(`Готово! Все 3 документа сохранены на Google Диск в папку «${folderName}».`);
      } catch (err) {
        onStatus('');
        alert('Ошибка при сохранении: ' + err.message);
      }
    },
  });

  tokenClient.requestAccessToken();
}
