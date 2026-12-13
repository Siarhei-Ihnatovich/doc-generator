import React, { useState, useRef } from 'react';
import { formatRussianDate, formatShortDate, numberToWordsRu, formatMoney } from './utils';
import FormPanel from './FormPanel';
import Preview from './Preview';
import LoginScreen from './LoginScreen';

const TODAY = new Date().toISOString().split('T')[0];

const EMPTY_FORM = {
  docNumber: 'б/н',
  docDate: formatRussianDate(TODAY),
  docDateShort: formatShortDate(TODAY),
  validUntil: '31.12.2026',
  protocolNumber: '',
  protocolDate: formatShortDate(TODAY),
  actNumber: '',
  actDate: formatShortDate(TODAY),
  serviceDate: formatShortDate(TODAY),
  serviceName: '',
  sum: '0,00',
  sumWords: 'ноль',
  clientFullName: '',
  clientShortName: '',
  clientSignatoryGenitive: '',
  clientBasis: '',
  clientAddress: '',
  clientBank: '',
  clientUnp: '',
  clientContacts: '',
  clientPosition: '',
  clientSignatoryShort: '',
};

export default function App() {
    const allowedEmail = (import.meta.env.VITE_ALLOWED_EMAIL || '').trim().toLowerCase();
  const [userEmail, setUserEmail] = useState(() => sessionStorage.getItem('docgen_auth_email') || '');

  

  const [rawDocDate, setRawDocDate] = useState(TODAY);
  const [rawProtocolDate, setRawProtocolDate] = useState(TODAY);
  const [rawActDate, setRawActDate] = useState(TODAY);
  const [rawSum, setRawSum] = useState('');
  const [formData, setFormData] = useState(EMPTY_FORM);

  const printRef = useRef();

  if (!userEmail || userEmail.toLowerCase() !== allowedEmail) {
    return <LoginScreen onSuccess={setUserEmail} />;
  }
  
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

  const handleReset = () => {
    setRawDocDate(TODAY);
    setRawProtocolDate(TODAY);
    setRawActDate(TODAY);
    setRawSum('');
    setFormData(EMPTY_FORM);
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
          onChange={handleChange} onReset={handleReset}
          printRef={printRef}
        />
        <div className="lg:col-span-7">
          <Preview formData={formData} printRef={printRef} />
        </div>
      </div>
    </div>
  );
}
