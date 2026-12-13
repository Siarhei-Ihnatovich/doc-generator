import React, { useState, useEffect, useRef } from 'react';
import PizZip from 'pizzip';
import Docxtemplater from 'docxtemplater';
import { renderAsync } from 'docx-preview';

export default function Preview({ formData, printRef }) {
  const [activeTab, setActiveTab] = useState('contract');
  const [errorMsg, setErrorMsg] = useState('');
  const containerRef = useRef();

  const templates = {
    contract: 'contract.docx',
    protocol: 'protocol.docx',
    act: 'act.docx',
  };

  useEffect(() => {
    let isCancelled = false;
    const timer = setTimeout(async () => {
      try {
        setErrorMsg('');
        const response = await fetch(`/templates/${templates[activeTab]}`);
        if (!response.ok) throw new Error(`Файл public/templates/${templates[activeTab]} не найден`);
        
        const content = await response.arrayBuffer();
        const zip = new PizZip(content);
        const doc = new Docxtemplater(zip, { paragraphLoop: true, linebreaks: true });
        doc.render(formData);

        const filledBlob = doc.getZip().generate({
          type: 'blob',
          mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        });

        if (!isCancelled && containerRef.current) {
          containerRef.current.innerHTML = '';
          await renderAsync(filledBlob, containerRef.current, null, {
            inWrapper: false,
            ignoreWidth: false,
            breakPages: true,
          });
        }
      } catch (err) {
        if (!isCancelled) setErrorMsg(err.message);
      }
    }, 300);

    return () => {
      isCancelled = true;
      clearTimeout(timer);
    };
  }, [activeTab, formData]);

  return (
    <div>
      <div className="flex gap-2 mb-3 print:hidden">
        <button
          onClick={() => setActiveTab('contract')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
            activeTab === 'contract' ? 'bg-blue-600 text-white' : 'bg-white text-slate-700 hover:bg-slate-200'
          }`}
        >
          Договор
        </button>
        <button
          onClick={() => setActiveTab('protocol')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
            activeTab === 'protocol' ? 'bg-blue-600 text-white' : 'bg-white text-slate-700 hover:bg-slate-200'
          }`}
        >
          Протокол {formData.protocolNumber ? `№ ${formData.protocolNumber}` : ''}
        </button>
        <button
          onClick={() => setActiveTab('act')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
            activeTab === 'act' ? 'bg-blue-600 text-white' : 'bg-white text-slate-700 hover:bg-slate-200'
          }`}
        >
          Акт {formData.actNumber ? `№ ${formData.actNumber}` : ''}
        </button>
      </div>

      {errorMsg && (
        <div className="bg-rose-50 text-rose-700 p-4 rounded-xl text-xs mb-3 border border-rose-200">
          {errorMsg}
        </div>
      )}

      <div ref={printRef} className="bg-white rounded-xl shadow-sm overflow-x-auto p-4">
        <div ref={containerRef} />
      </div>
    </div>
  );
}
