import React, { useState, useRef } from 'react';
import { formatRussianDate, formatShortDate, numberToWordsRu, formatMoney } from './utils';
import FormPanel from './FormPanel';
import Preview from './Preview';

export default function App() {
  const [rawDocDate, setRawDocDate] = useState('2025-11-21');
  const [rawProtocolDate, setRawProtocolDate] = useState('2026-12-10');
  const [rawActDate, setRawActDate] = useState('2026-12-12');
  const [rawSum, setRawSum] = useState('300');

  const [formData, setFormData] = useState({
    docNumber: 'б/н',
    docDate: '«21» ноября 2025',
    docDateShort: '21.11.2025',
    validUntil: '31.12.2026',
    protocolNumber: '03',
    protocolDate: '10.12.2026',
    actNumber: '03',
    actDate: '12.12.2026',
    serviceDate: '12.12.2026',
    serviceName: 'Экскурсионное обслуживание и сопровождение в г. Брест',
    sum: '300,00',
    sumWords: 'триста',
    clientFullName: 'Туристско-экскурсионное дочернее унитарное предприятие «Бресттурист»',
    clientShortName: 'Унитарное предприятие «Бресттурист»',
    clientSignatoryGenitive: 'начальника отдела бюро путешествий и экскурсий Окулич Марии Сергеевны',
    clientBasis: 'Доверенности №9 от 20.11.2025',
    clientAddress: '224013 г. Брест, бульвар Шевченко, 6',
    clientBank: 'р/с BY18BLBB30120200210034001001 в Дирекции ОАО «Белинвестбанк» по Брестской области, 224030 г. Брест, ул. Советская, 50, БИК BLBBBY2X',
    clientUnp: 'УНН 200210034 ОКПО 02592789',
    clientContacts: 'т/ф +375162221658',
    clientPosition: 'Начальник отдела бюро путешествий и экскурсий',
    clientSignatoryShort: 'М.С. Окулич',
  });

  const printRef = useRef();

  const handleDocDate = (e) => {
    const val = e.target.value;
    setRawDocDate(val);
    setFormData((p) => ({ ...p, docDate: formatRussianDate(val), docDateShort: formatShortDate(val) }));
  };

  const handleProtocolDate = (e) => {
    const val = e.target.value;
    setRawProtocolDate(val);
    setFormData((p) => ({ ...p, protocolDate: formatShortDate(val) }));
  };

  const handleActDate = (e) => {
    const val = e.target.value;
    setRawActDate(val);
    const short = formatShortDate(val);
    setFormData((p) => ({ ...p, actDate: short, serviceDate: short }));
  };

  const handleSumChange = (e) => {
    const val = e.target.value;
    setRawSum(val);
    setFormData((p) => ({ ...p, sum: formatMoney(val), sumWords: numberToWordsRu(val) }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        <FormPanel
          formData={formData} setFormData={setFormData}
          rawDocDate={rawDocDate} onDocDate={handleDocDate}
          rawProtocolDate={rawProtocolDate} onProtocolDate={handleProtocolDate}
          rawActDate={rawActDate} onActDate={handleActDate}
          rawSum={rawSum} onSumChange={handleSumChange}
          onChange={handleChange} printRef={printRef}
        />
        <div className="lg:col-span-7">
          <Preview formData={formData} printRef={printRef} />
        </div>
      </div>
    </div>
  );
}
