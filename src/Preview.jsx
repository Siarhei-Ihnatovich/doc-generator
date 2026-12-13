import React, { useState } from 'react';

export default function Preview({ formData, printRef }) {
  const [activeTab, setActiveTab] = useState('contract');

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
          Протокол № {formData.protocolNumber}
        </button>
        <button
          onClick={() => setActiveTab('act')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
            activeTab === 'act' ? 'bg-blue-600 text-white' : 'bg-white text-slate-700 hover:bg-slate-200'
          }`}
        >
          Акт № {formData.actNumber}
        </button>
      </div>

      <div ref={printRef} className="bg-white p-8 md:p-12 rounded-xl shadow-sm text-xs text-slate-900 leading-normal font-serif">
        {activeTab === 'contract' && (
          <div>
            <h2 className="text-center font-bold text-sm uppercase mb-3">
              ДОГОВОР НА ОКАЗАНИЕ ЭКСКУРСИОННЫХ УСЛУГ № {formData.docNumber}
            </h2>
            <div className="flex justify-between mb-4">
              <span>{formData.docDate}</span>
              <span>г. Брест</span>
            </div>
            <p className="mb-3 text-justify indent-6">
              Индивидуальный предприниматель Игнатович Сергей Викторович, действующий на основании свидетельства о государственной регистрации №291830049, выданного 23.09.2025 г. Администрацией Московского района г. Бреста, и свидетельства об аттестации экскурсовода №004990, выданного ГУ «Национальное агентство по туризму» 24.11.2026 г., именуемый в дальнейшем «Исполнитель», с одной стороны и <strong>{formData.clientFullName}</strong>, именуемое в дальнейшем «Заказчик», в лице <strong>{formData.clientSignatoryGenitive}</strong>, действующей на основании <strong>{formData.clientBasis}</strong>, с другой стороны, заключили настоящий договор о нижеследующем.
            </p>
            <p className="font-bold text-center my-2">9. СРОК ДЕЙСТВИЯ ДОГОВОРА</p>
            <p className="mb-3 text-justify indent-6">
              9.1. Договор вступает в силу с момента его подписания Сторонами и действует до <strong>{formData.validUntil}</strong>.
            </p>
          </div>
        )}

        {(activeTab === 'protocol' || activeTab === 'act') && (
          <div>
            <h2 className="text-center font-bold text-sm uppercase">
              {activeTab === 'protocol'
                ? `ПРОТОКОЛ СОГЛАСОВАНИЯ ЦЕНЫ № ${formData.protocolNumber} от ${formData.protocolDate}`
                : `АКТ СДАЧИ-ПРИЕМКИ ОКАЗАННЫХ УСЛУГ № ${formData.actNumber} от ${formData.actDate}`}
            </h2>
            <p className="text-center text-xs mb-4">
              к Договору на оказание экскурсионных услуг № {formData.docNumber} от {formData.docDateShort}
            </p>
            <p className="mb-3 text-justify indent-6">
              ИП Игнатович Сергей Викторович («Исполнитель») с одной стороны и <strong>{formData.clientFullName}</strong> («Заказчик»), в лице <strong>{formData.clientSignatoryGenitive}</strong>, действующей на основании <strong>{formData.clientBasis}</strong>, с другой стороны, {activeTab === 'protocol' ? 'достигли соглашения о договорной цене:' : 'подписали настоящий акт об оказании услуг:'}
            </p>
            <div className="grid grid-cols-12 border border-slate-400 text-[11px] my-3">
              <div className="col-span-1 border-r border-b border-slate-400 p-1.5 font-bold text-center">№</div>
              <div className="col-span-6 border-r border-b border-slate-400 p-1.5 font-bold text-center">Наименование услуги</div>
              <div className="col-span-3 border-r border-b border-slate-400 p-1.5 font-bold text-center">Дата</div>
              <div className="col-span-2 border-b border-slate-400 p-1.5 font-bold text-center">Стоимость</div>

              <div className="col-span-1 border-r border-slate-400 p-1.5 text-center">1</div>
              <div className="col-span-6 border-r border-slate-400 p-1.5">{formData.serviceName}</div>
              <div className="col-span-3 border-r border-slate-400 p-1.5 text-center">{formData.serviceDate}</div>
              <div className="col-span-2 p-1.5 text-right">{formData.sum}</div>
            </div>
            <p className="mb-3">
              Всего стоимость оказанных услуг составляет <strong>{formData.sum} ({formData.sumWords})</strong> белорусских рублей без НДС.
            </p>
          </div>
        )}

        <p className="font-bold text-center my-3">РЕКВИЗИТЫ И ПОДПИСИ СТОРОН</p>
        <div className="grid grid-cols-2 border border-slate-400 text-[11px]">
          <div className="border-r border-b border-slate-400 p-2 font-bold text-center">Исполнитель</div>
          <div className="border-b border-slate-400 p-2 font-bold text-center">Заказчик</div>
          <div className="border-r border-b border-slate-400 p-2">
            ИП Игнатович Сергей Викторович<br/>
            224033 г. Брест, ул. Вульковская, 96А, кв. 28<br/>
            УНП 291830049, р/с BY22PJCB30135063301000000933 ОАО «Приорбанк»<br/>
            БИК PJCBBY2X, +375298008987
          </div>
          <div className="border-b border-slate-400 p-2">
            {formData.clientShortName}<br/>
            {formData.clientAddress}<br/>
            {formData.clientBank}<br/>
            {formData.clientUnp}<br/>
            {formData.clientContacts}
          </div>
          <div className="border-r border-slate-400 p-2">
            Индивидуальный предприниматель<br/><br/>
            _______________ С.В. Игнатович
          </div>
          <div className="p-2">
            {formData.clientPosition}<br/><br/>
            _______________ {formData.clientSignatoryShort}
          </div>
        </div>
      </div>
    </div>
  );
}
