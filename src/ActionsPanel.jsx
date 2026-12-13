import React, { useState } from 'react';
import { FileText, Printer, Download, CloudUpload, FolderCheck } from 'lucide-react';
import { generateWordDoc, generatePdfDoc } from './utils';
import { authorizeAndGetFolders, uploadPackage } from './googleDrive';

export default function ActionsPanel({ formData, printRef }) {
  const [driveStatus, setDriveStatus] = useState('');
  const [driveAuth, setDriveAuth] = useState(null);
  const [selectedFolder, setSelectedFolder] = useState('');
  const [createSubfolder, setCreateSubfolder] = useState(true);

  const handleDriveClick = async () => {
    try {
      setDriveStatus('Подключение к Google...');
      const authData = await authorizeAndGetFolders();
      setDriveAuth(authData);
      setDriveStatus('');
    } catch (err) {
      setDriveStatus('');
      alert('Ошибка: ' + err.message);
    }
  };

  const handleConfirmUpload = async () => {
    if (!driveAuth) return;
    try {
      await uploadPackage(driveAuth.token, selectedFolder, createSubfolder, formData, setDriveStatus);
      setDriveStatus('');
      setDriveAuth(null);
      alert('Готово! Все 3 документа успешно загружены на Google Диск.');
    } catch (err) {
      setDriveStatus('');
      alert('Ошибка загрузки: ' + err.message);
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
          <label className="block text-xs font-semibold text-emerald-900">Выберите папку на Google Диске:</label>
          <select value={selectedFolder} onChange={(e) => setSelectedFolder(e.target.value)}
            className="w-full rounded border border-emerald-300 bg-white px-2 py-1.5 text-xs">
            <option value="">-- Корневая папка (Мой диск) --</option>
            {driveAuth.folders.map((f) => (
              <option key={f.id} value={f.id}>{f.name}</option>
            ))}
          </select>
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
