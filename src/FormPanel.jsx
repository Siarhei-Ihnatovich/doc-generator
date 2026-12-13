import React from 'react';
import ActionsPanel from './ActionsPanel';

export default function FormPanel({
  formData, setFormData,
  rawDocDate, onDocDate,
  rawProtocolDate, onProtocolDate,
  rawActDate, onActDate,
  rawSum, onSumChange,
  onChange, onReset, printRef
}) {
  return (
    <div className="lg:col-span-5 bg-white p-5 rounded-xl shadow-sm space-y-3 print:hidden h-fit">
      <div className="flex items-center justify-between border-b pb-2">
        <h1 className="text-base font-bold text-slate-800">1. Параметры пакета документов</h1>
        <button
          type="button"
          onClick={onReset}
          className="text-xs text-slate-500 hover:text-rose-600 underline cursor-pointer"
        >
          Очистить всё
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div>
          <label className="block text-xs font-medium text-slate-600">№ Договора</label>
          <input type="text" name="docNumber" value={formData.docNumber} onChange={onChange} className="mt-1 w-full rounded border border-slate-300 px-2 py-1 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600">Дата договора</label>
          <input type="date" value={rawDocDate} onChange={onDocDate} className="mt-1 w-full rounded border border-slate-300 px-2 py-1 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600">Действует до</label>
          <input type="text" name="validUntil" value={formData.validUntil} onChange={onChange} className="mt-1 w-full rounded border border-slate-300 px-2 py-1 text-sm" />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div>
          <label className="block text-xs font-medium text-slate-600">№ Протокола / Акта</label>
          <input type="text" value={formData.actNumber} onChange={(e) => setFormData((p) => ({ ...p, actNumber: e.target.value, protocolNumber: e.target.value }))} className="mt-1 w-full rounded border border-slate-300 px-2 py-1 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600">Дата протокола</label>
          <input type="date" value={rawProtocolDate} onChange={onProtocolDate} className="mt-1 w-full rounded border border-slate-300 px-2 py-1 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600">Дата акта / услуги</label>
          <input type="date" value={rawActDate} onChange={onActDate} className="mt-1 w-full rounded border border-slate-300 px-2 py-1 text-sm" />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div className="col-span-2">
          <label className="block text-xs font-medium text-slate-600">Наименование услуги</label>
          <input type="text" name="serviceName" value={formData.serviceName} onChange={onChange} className="mt-1 w-full rounded border border-slate-300 px-2 py-1 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600">Сумма (BYN)</label>
          <input type="number" step="0.01" value={rawSum} onChange={onSumChange} className="mt-1 w-full rounded border border-slate-300 px-2 py-1 text-sm font-semibold" />
        </div>
      </div>
      <p className="text-[11px] text-slate-500 -mt-1">Прописью: <strong>{formData.sum} ({formData.sumWords})</strong></p>

      <h2 className="text-base font-bold text-slate-800 border-b pb-1 pt-1">2. Данные Заказчика</h2>

      <div>
        <label className="block text-xs font-medium text-slate-600">Полное название</label>
        <input type="text" name="clientFullName" value={formData.clientFullName} onChange={onChange} className="mt-1 w-full rounded border border-slate-300 px-2 py-1 text-sm" />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="block text-xs font-medium text-slate-600">Краткое название</label>
          <input type="text" name="clientShortName" value={formData.clientShortName} onChange={onChange} className="mt-1 w-full rounded border border-slate-300 px-2 py-1 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600">На основании</label>
          <input type="text" name="clientBasis" value={formData.clientBasis} onChange={onChange} className="mt-1 w-full rounded border border-slate-300 px-2 py-1 text-sm" />
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-600">В лице (должность и ФИО в род. падеже)</label>
        <input type="text" name="clientSignatoryGenitive" value={formData.clientSignatoryGenitive} onChange={onChange} className="mt-1 w-full rounded border border-slate-300 px-2 py-1 text-sm" />
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-600">Юридический адрес</label>
        <input type="text" name="clientAddress" value={formData.clientAddress} onChange={onChange} className="mt-1 w-full rounded border border-slate-300 px-2 py-1 text-sm" />
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-600">Банковские реквизиты</label>
        <textarea name="clientBank" rows="2" value={formData.clientBank} onChange={onChange} className="mt-1 w-full rounded border border-slate-300 px-2 py-1 text-sm" />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="block text-xs font-medium text-slate-600">УНП / УНН / ОКПО</label>
          <input type="text" name="clientUnp" value={formData.clientUnp} onChange={onChange} className="mt-1 w-full rounded border border-slate-300 px-2 py-1 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600">Контакты</label>
          <input type="text" name="clientContacts" value={formData.clientContacts} onChange={onChange} className="mt-1 w-full rounded border border-slate-300 px-2 py-1 text-sm" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="block text-xs font-medium text-slate-600">Должность в подписи</label>
          <input type="text" name="clientPosition" value={formData.clientPosition} onChange={onChange} className="mt-1 w-full rounded border border-slate-300 px-2 py-1 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600">И.О. Фамилия в подписи</label>
          <input type="text" name="clientSignatoryShort" value={formData.clientSignatoryShort} onChange={onChange} className="mt-1 w-full rounded border border-slate-300 px-2 py-1 text-sm" />
        </div>
      </div>

      <ActionsPanel formData={formData} printRef={printRef} />
    </div>
  );
}
