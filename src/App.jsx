import React, { useState, useRef } from 'react';
import PizZip from 'pizzip';
import Docxtemplater from 'docxtemplater';
import { saveAs } from 'file-saver';
import html2pdf from 'html2pdf.js';
import { FileText, Printer, Download } from 'lucide-react';

export default function App() {
  const [formData, setFormData] = useState({
    docNumber: '15/2026',
    docDate: new Date().toISOString().split('T')[0],
    clientName: 'ООО «Вектор Плюс»',
    clientUnp: '291234567',
    clientDirector: 'Иванова Ивана Ивановича',
    clientAddress: 'г. Брест, ул. Советская, 1',
    clientBank: 'BY12 ALFA 3012 0000 0000 0000 0000 в ЗАО «Альфа-Банк»',
    serviceName: 'Разработка веб-приложения',
    sum: '1500.00',
    sumWords: 'Одна тысяча пятьсот белорусских рублей 00 копеек'
  });

  const printRef = useRef();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Генерация и скачивание WORD (.docx)
  const generateWord = async (templateName, outputFileName) => {
    try {
      const response = await fetch(`/templates/${templateName}`);
      if (!response.ok) throw new Error(`Файл public/templates/${templateName} не найден`);
      
      const content = await response.arrayBuffer();
      const zip = new PizZip(content);
      const doc = new Docxtemplater(zip, {
        paragraphLoop: true,
        linebreaks: true,
      });

      doc.render(formData);

      const out = doc.getZip().generate({
        type: 'blob',
        mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      });

      saveAs(out, `${outputFileName}_${formData.docNumber}.docx`);
    } catch (error) {
      alert('Ошибка: ' + error.message);
    }
  };

  // Генерация и скачивание PDF
  const generatePDF = () => {
    const element = printRef.current;
    const opt = {
      margin:       15,
      filename:     `Документ_${formData.docNumber}.pdf`,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2 },
      jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save();
  };

  // Печать
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* ЛЕВАЯ КОЛОНКА: Форма ввода */}
        <div className="lg:col-span-5 bg-white p-6 rounded-xl shadow-sm space-y-4 print:hidden">
          <h1 className="text-xl font-bold text-slate-800 border-b pb-3">
            Данные для документов
          </h1>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600">Номер документа</label>
              <input type="text" name="docNumber" value={formData.docNumber} onChange={handleChange}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600">Дата</label>
              <input type="date" name="docDate" value={formData.docDate} onChange={handleChange}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600">Название организации (Заказчик)</label>
            <input type="text" name="clientName" value={formData.clientName} onChange={handleChange}
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600">УНП / ИНН</label>
              <input type="text" name="clientUnp" value={formData.clientUnp} onChange={handleChange}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600">В лице (род. падеж)</label>
              <input type="text" name="clientDirector" value={formData.clientDirector} onChange={handleChange}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600">Юридический адрес</label>
            <input type="text" name="clientAddress" value={formData.clientAddress} onChange={handleChange}
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600">Банковские реквизиты</label>
            <textarea name="clientBank" rows="2" value={formData.clientBank} onChange={handleChange}
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600">Наименование работ / услуг</label>
            <input type="text" name="serviceName" value={formData.serviceName} onChange={handleChange}
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600">Сумма (цифрами)</label>
              <input type="text" name="sum" value={formData.sum} onChange={handleChange}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600">Сумма прописью</label>
              <input type="text" name="sumWords" value={formData.sumWords} onChange={handleChange}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
            </div>
          </div>

          {/* Кнопки экспорта */}
          <div className="pt-4 border-t space-y-2">
            <p className="text-xs font-semibold text-slate-500 uppercase">Скачать в Word (.docx):</p>
            <div className="grid grid-cols-3 gap-2">
              <button onClick={() => generateWord('contract.docx', 'Договор')}
                className="flex items-center justify-center gap-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-3 rounded-lg text-xs font-medium cursor-pointer">
                <FileText size={15} /> Договор
              </button>
              <button onClick={() => generateWord('protocol.docx', 'Протокол')}
                className="flex items-center justify-center gap-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-3 rounded-lg text-xs font-medium cursor-pointer">
                <FileText size={15} /> Протокол
              </button>
              <button onClick={() => generateWord('act.docx', 'Акт')}
                className="flex items-center justify-center gap-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-3 rounded-lg text-xs font-medium cursor-pointer">
                <FileText size={15} /> Акт
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2">
              <button onClick={generatePDF}
                className="flex items-center justify-center gap-2 bg-rose-600 hover:bg-rose-700 text-white py-2 px-4 rounded-lg text-sm font-medium cursor-pointer">
                <Download size={16} /> Скачать PDF
              </button>
              <button onClick={handlePrint}
                className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-900 text-white py-2 px-4 rounded-lg text-sm font-medium cursor-pointer">
                <Printer size={16} /> Печать
              </button>
            </div>
          </div>
        </div>

        {/* ПРАВАЯ КОЛОНКА: Живой предпросмотр */}
        <div className="lg:col-span-7">
          <div ref={printRef} className="bg-white p-10 rounded-xl shadow-sm min-h-[800px] text-sm text-slate-800 leading-relaxed">
            <h2 className="text-center font-bold text-base uppercase mb-4">
              ДОГОВОР № {formData.docNumber}
            </h2>
            <div className="flex justify-between mb-6">
              <span>г. Брест</span>
              <span>{formData.docDate}</span>
            </div>
            <p className="mb-4">
              <strong>{formData.clientName}</strong>, именуемое в дальнейшем «Заказчик», в лице {formData.clientDirector}, 
              действующего на основании Устава, с одной стороны, и Исполнитель, с другой стороны, заключили настоящий договор о нижеследующем:
            </p>
            <p className="mb-4">
              1. Исполнитель обязуется выполнить следующие работы: <strong>{formData.serviceName}</strong>.
            </p>
            <p className="mb-6">
              2. Стоимость работ составляет <strong>{formData.sum}</strong> ({formData.sumWords}).
            </p>
            <div className="border-t pt-4 mt-8 text-xs">
              <p className="font-bold mb-1">Реквизиты Заказчика:</p>
              <p>{formData.clientName}</p>
              <p>УНП: {formData.clientUnp}</p>
              <p>Адрес: {formData.clientAddress}</p>
              <p>Р/с: {formData.clientBank}</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
