import React, { useState } from 'react';
import { FileText, Printer, Download, CloudUpload } from 'lucide-react';
import { generateWordDoc, generatePdfDoc } from './utils';
import { savePackageToGoogleDrive } from './googleDrive';

export default function ActionsPanel({ formData, printRef }) {
  const [driveStatus, setDriveStatus] = useState('');

  return (
    <div className="pt-2 border-t space-y-2">
      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => generateWordDoc('contract.docx', 'Договор', formData)}
          className="flex items-center justify-center gap-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-2 rounded-lg text-xs font-medium cursor-pointer"
        >
          <FileText size={14} /> Договор
        </button>
        <button
          type="button"
          onClick={() => generateWordDoc('protocol.docx', 'Протокол', formData)}
          className="flex items-center justify-center gap-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-2 rounded-lg text-xs font-medium cursor-pointer"
        >
          <FileText size={14} /> Протокол
        </button>
        <button
          type="button"
          onClick={() => generateWordDoc('act.docx', 'Акт', formData)}
          className="flex items-center justify-center gap-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-2 rounded-lg text-xs font-medium cursor-pointer"
        >
          <FileText size={14} /> Акт
        </button>
      </div>

      <button
        type="button"
        disabled={Boolean(driveStatus)}
        onClick={() => savePackageToGoogleDrive(formData, setDriveStatus)}
        className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white py-2 px-3 rounded-lg text-xs font-semibold cursor-pointer"
      >
        <CloudUpload size={16} />
        {driveStatus || 'Сохранить пакет на Google Диск'}
      </button>

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => generatePdfDoc(printRef.current, `Пакет_${formData.actNumber}`)}
          className="flex items-center justify-center gap-1.5 bg-rose-600 hover:bg-rose-700 text-white py-2 px-3 rounded-lg text-xs font-medium cursor-pointer"
        >
          <Download size={15} /> Скачать PDF
        </button>
        <button
          type="button"
          onClick={() => window.print()}
          className="flex items-center justify-center gap-1.5 bg-slate-800 hover:bg-slate-900 text-white py-2 px-3 rounded-lg text-xs font-medium cursor-pointer"
        >
          <Printer size={15} /> Печать
        </button>
      </div>
    </div>
  );
}
