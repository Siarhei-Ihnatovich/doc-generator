import React from 'react';
import { FileText, Printer, Download } from 'lucide-react';
import { generateWordDoc, generatePdfDoc } from './utils';

export default function ActionsPanel({ formData, printRef }) {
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
