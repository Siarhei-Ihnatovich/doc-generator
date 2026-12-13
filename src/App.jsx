import React, { useState, useRef } from 'react';
import { FileText, Printer, Download } from 'lucide-react';
import { formatRussianDate, generateWordDoc, generatePdfDoc } from './utils';
import Preview from './Preview';

export default function App() {
  const [rawDate, setRawDate] = useState('2025-11-21');
  const [formData, setFormData] = useState({
    docNumber: 'б/н',
    docDate: '«21» ноября 2025',
    clientFullName: 'Туристско-экскурсионное дочернее унитарное предприятие «Бресттурист»',
    clientShortName: 'Унитарное предприятие «Бресттурист»',
    clientSignatoryGenitive: 'начальника отдела бюро путешествий и экскурсий Окулич Марии Сергеевны',
    clientBasis: 'Доверенности №9 от 20.11.2025',
    validUntil: '31.12.2026',
    clientAddress: '224013 г. Брест, бульвар Шевченко, 6',
    clientBank: 'р/с BY18BLBB30120200210034001001 в Дирекции ОАО «Белинвестбанк» по Брестской области, 224030 г. Брест, ул. Советская, 50, БИК BLBBBY2X',
    clientUnp: 'УНН 200210034 ОКПО 02592789',
    clientContacts: 'т/ф +375162221658',
    clientPosition: 'Начальник отдела бюро путешествий и экскурсий',
    clientSignatoryShort: 'М.С. Окулич',
  });

  const printRef = useRef();

  const handleDateChange = (e) => {
    const newDate = e.target.value;
    setRawDate(newDate);
    setFormData((prev) => ({ ...prev, docDate: formatRussianDate(newDate) }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-white p-6 rounded-xl shadow-sm space-y-3 print:hidden h-fit">
          <h1 className="text-lg font-bold text-slate-800 border-b pb-2">Данные Заказчика и договора</h1>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block text-xs font-medium text-slate-600">Номер</label>
              <input type="text" name="docNumber" value={formData.docNumber} onChange={handleChange} className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600">Дата</label>
              <input type="date" value={rawDate} onChange={handleDateChange} className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600">Действует до</label>
              <input type="text" name="validUntil" value={formData.validUntil} onChange={handleChange} className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-sm" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600">Полное название (для шапки)</label>
            <textarea name="clientFullName" rows="2" value={formData.clientFullName} onChange={handleChange} className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-sm" />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600">Краткое название (для реквизитов)</label>
            <input type="text" name="clientShortName" value={formData.clientShortName} onChange={handleChange} className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-sm" />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600">В лице (должность и ФИО в род. падеже)</label>
            <textarea name="clientSignatoryGenitive" rows="2" value={formData.clientSignatoryGenitive} onChange={handleChange} className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-sm" />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600">Действующего на основании</label>
            <input type="text" name="clientBasis" value={formData.clientBasis} onChange={handleChange} className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-sm" />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600">Юридический адрес</label>
            <input type="text" name="clientAddress" value={formData.clientAddress} onChange={handleChange} className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-sm" />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600">Банковские реквизиты (р/с, банк, БИК)</label>
            <textarea name="clientBank" rows="2" value={formData.clientBank} onChange={handleChange} className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-sm" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-medium text-slate-600">УНП / УНН / ОКПО</label>
              <input type="text" name="clientUnp" value={formData.clientUnp} onChange={handleChange} className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600">Контакты (тел/email)</label>
              <input type="text" name="clientContacts" value={formData.clientContacts} onChange={handleChange} className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-sm" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-medium text-slate-600">Должность в подписи</label>
              <input type="text" name="clientPosition" value={formData.clientPosition} onChange={handleChange} className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600">И.О. Фамилия в подписи</label>
              <input type="text" name="clientSignatoryShort" value={formData.clientSignatoryShort} onChange={handleChange} className="mt-1 w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-sm" />
            </div>
          </div>

          <div className="pt-3 border-t space-y-2">
            <p className="text-xs font-semibold text-slate-500 uppercase">Скачать в Word (.docx):</p>
            <div className="grid grid-cols-3 gap-2">
              <div onClick={() => generateWordDoc('contract.docx', 'Договор', formData)} className="flex items-center justify-center gap-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-3 rounded-lg text-xs font-medium cursor-pointer">
                <FileText size={15} /> Договор
              </div>
              <div onClick={() => generateWordDoc('protocol.docx', 'Протокол', formData)} className="flex items-center justify-center gap-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-3 rounded-lg text-xs font-medium cursor-pointer">
                <FileText size={15} /> Протокол
              </div>
              <div onClick={() => generateWordDoc('act.docx', 'Акт', formData)} className="flex items-center justify-center gap-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-3 rounded-lg text-xs font-medium cursor-pointer">
                <FileText size={15} /> Акт
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <div onClick={() => generatePdfDoc(printRef.current, formData.docNumber)} className="flex items-center justify-center gap-2 bg-rose-600 hover:bg-rose-700 text-white py-2 px-4 rounded-lg text-sm font-medium cursor-pointer">
                <Download size={16} /> Скачать PDF
              </div>
              <div onClick={() => window.print()} className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-900 text-white py-2 px-4 rounded-lg text-sm font-medium cursor-pointer">
                <Printer size={16} /> Печать
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <Preview formData={formData} printRef={printRef} />
        </div>
      </div>
    </div>
  );
}
