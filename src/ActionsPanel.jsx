import React, { useState } from 'react';
import { FileText, Printer, Download, CloudUpload, FolderCheck, Folder, ChevronRight } from 'lucide-react';
import { generateWordDoc, generatePdfDoc } from './utils';
import { authorizeAndGetFolders, getSubfolders, uploadPackage } from './googleDrive';

export default function ActionsPanel({ formData, printRef }) {
  const [driveStatus, setDriveStatus] = useState('');
  const [driveAuth, setDriveAuth] = useState(null);
  const [folderPath, setFolderPath] = useState([{ id: '', name: 'Мой диск' }]);
  const [createSubfolder, setCreateSubfolder] = useState(true);

    const handleDriveClick = async () => {
    try {
      setDriveStatus('Подключение...');
      const auth = await authorizeAndGetFolders();
      setDriveAuth(auth);
      setFolderPath([{ id: '', name: 'Мой диск' }]);
      setDriveStatus('');
    } catch (e) {
      setDriveStatus('');
      alert('Ошибка: ' + e.message);
    }
  };

  const openFolder = async (folder) => {
    setDriveStatus('Загрузка...');
    try {
      const sub = await getSubfolders(driveAuth.token, folder.id);
      setDriveAuth({ ...driveAuth, folders: sub });
      setFolderPath([...folderPath, folder]);
    } finally {
      setDriveStatus('');
    }
  };

  const goBack = async (idx) => {
    const target = folderPath[idx];
    setDriveStatus('Загрузка...');
    try {
      const sub = await getSubfolders(driveAuth.token, target.id || 'root');
      setDriveAuth({ ...driveAuth, folders: sub });
      setFolderPath(folderPath.slice(0, idx + 1));
    } finally {
      setDriveStatus('');
    }
  };

  const handleConfirmUpload = async () => {
    try {
      const currentId = folderPath[folderPath.length - 1].id;
      await uploadPackage(driveAuth.token, currentId, createSubfolder, formData, setDriveStatus);
      setDriveAuth(null);
      alert('Готово! Пакет загружен.');
    } catch (e) {
      alert('Ошибка: ' + e.message);
    } finally {
      setDriveStatus('');
    }
  };

  return (
    <div className="pt-2 border-t space-y-2">
      <div className="grid grid-cols-3 gap-2">
        <button type="button" onClick={() => generateWordDoc('contract.docx', 'Договор', formData)}
          className="flex items-center justify-center gap-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-2 rounded-lg text-xs font-medium cursor-pointer">
          <FileText size={14} /> Договор
        </button>
        <button type="button" onClick={() => generateWordDoc('protocol.docx', 'Протокол', formData)}
          className="flex items-center justify-center gap-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-2 rounded-lg text-xs font-medium cursor-pointer">
          <FileText size={14} /> Протокол
        </button>
        <button type="button" onClick={() => generateWordDoc('act.docx', 'Акт', formData)}
          className="flex items-center justify-center gap-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-2 rounded-lg text-xs font-medium cursor-pointer">
          <FileText size={14} /> Акт
        </button>
      </div>

      {!driveAuth ? (
        <button type="button" disabled={Boolean(driveStatus)} onClick={handleDriveClick}
          className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white py-2 px-3 rounded-lg text-xs font-semibold cursor-pointer">
          <CloudUpload size={16} />
          {driveStatus || 'Сохранить пакет на Google Диск'}
        </button>
      ) : (
        <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-lg space-y-2">
                    <div className="flex flex-wrap items-center gap-1 text-xs font-semibold text-emerald-900">
            {folderPath.map((item, i) => (
              <React.Fragment key={i}>
                {i > 0 && <ChevronRight size={12} />}
                <button type="button" onClick={() => goBack(i)} className="hover:underline cursor-pointer">
                  {item.name}
                </button>
              </React.Fragment>
            ))}
          </div>

          <div className="max-h-36 overflow-y-auto bg-white border border-emerald-300 rounded divide-y">
            {driveAuth.folders.length === 0 ? (
              <div className="p-2 text-xs text-slate-400">Вложенных папок нет</div>
            ) : (
              driveAuth.folders.map((f) => (
                <button key={f.id} type="button" onClick={() => openFolder(f)}
                  className="w-full flex items-center gap-2 px-2 py-1.5 text-xs text-left hover:bg-emerald-50 cursor-pointer">
                  <Folder size={14} className="text-emerald-600 shrink-0" />
                  <span className="truncate">{f.name}</span>
                </button>
              ))
            )}
          </div>

          <label className="flex items-center gap-1.5 text-xs text-slate-700 cursor-pointer">
            <input type="checkbox" checked={createSubfolder} onChange={(e) => setCreateSubfolder(e.target.checked)} />
            Создать внутри подпапку для этого заказа
          </label>
          <div className="flex gap-2">
            <button type="button" disabled={Boolean(driveStatus)} onClick={handleConfirmUpload}
              className="flex-1 flex items-center justify-center gap-1 bg-emerald-600 hover:bg-emerald-700 text-white py-1.5 px-3 rounded text-xs font-semibold cursor-pointer">
              <FolderCheck size={14} /> {driveStatus || 'Загрузить сюда'}
            </button>
            <button type="button" onClick={() => setDriveAuth(null)}
              className="bg-white border border-slate-300 text-slate-600 py-1.5 px-2.5 rounded text-xs cursor-pointer">
              Отмена
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-2">
        <button type="button" onClick={() => generatePdfDoc(printRef.current, `Пакет_${formData.actNumber || 'б-н'}`)}
          className="flex items-center justify-center gap-1.5 bg-rose-600 hover:bg-rose-700 text-white py-2 px-3 rounded-lg text-xs font-medium cursor-pointer">
          <Download size={15} /> Скачать PDF
        </button>
        <button type="button" onClick={() => window.print()}
          className="flex items-center justify-center gap-1.5 bg-slate-800 hover:bg-slate-900 text-white py-2 px-3 rounded-lg text-xs font-medium cursor-pointer">
          <Printer size={15} /> Печать
        </button>
      </div>
    </div>
  );
}
