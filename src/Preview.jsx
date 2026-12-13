import React from 'react';

export default function Preview({ formData, printRef }) {
  return (
    <div ref={printRef} className="bg-white p-8 md:p-12 rounded-xl shadow-sm text-xs text-slate-900 leading-normal font-serif">
      <h2 className="text-center font-bold text-sm uppercase mb-3">
        ДОГОВОР НА ОКАЗАНИЕ ЭКСКУРСИОННЫХ УСЛУГ № {formData.docNumber}
      </h2>
      <div className="flex justify-between mb-4">
        <span>{formData.docDate}</span>
        <span>г. Брест</span>
      </div>
      <p className="mb-3 text-justify indent-6">
        Индивидуальный предприниматель Игнатович Сергей Викторович, действующий на основании свидетельства о государственной регистрации №291830049, выданного 23.09.2025 г. Администрацией Московского района г. Бреста, и свидетельства об аттестации экскурсовода №003743, выданного Национальным агентством по туризму РБ от 28.10.2022 г., именуемый в дальнейшем «Исполнитель», с одной стороны и <strong>{formData.clientFullName}</strong>, именуемое в дальнейшем «Заказчик», в лице <strong>{formData.clientSignatoryGenitive}</strong>, действующей на основании <strong>{formData.clientBasis}</strong>, с другой стороны, именуемые вместе «Стороны», а по отдельности «Сторона», заключили настоящий договор (далее – Договор) о нижеследующем.
      </p>
      <p className="font-bold text-center my-2">1. ПРЕДМЕТ ДОГОВОРА</p>
      <p className="mb-1 text-justify indent-6">1.1. Исполнитель обязуется оказать Заказчику экскурсионные услуги в объеме и на условиях, предусмотренных настоящим Договором и заявкой Заказчика.</p>
      <p className="mb-2 text-justify indent-6">1.2. Программу, маршрут экскурсии, время и дату проведения экскурсии, пункты отправления и прибытия, продолжительность экскурсии и прочие условия Заказчик оговаривает с Исполнителем и фиксирует в заявке по электронной почте или иным способом электронной связи.</p>
      <p className="font-bold text-center my-2">9. СРОК ДЕЙСТВИЯ, ИЗМЕНЕНИЕ И РАСТОРЖЕНИЕ ДОГОВОРА</p>
      <p className="mb-3 text-justify indent-6">
        9.1. Договор вступает в силу с момента его подписания Сторонами и действует до <strong>{formData.validUntil}</strong>.
      </p>
      <p className="font-bold text-center my-3">10. РЕКВИЗИТЫ И ПОДПИСИ СТОРОН</p>
      <div className="grid grid-cols-2 border border-slate-400 text-[11px]">
        <div className="border-r border-b border-slate-400 p-2 font-bold text-center">Исполнитель</div>
        <div className="border-b border-slate-400 p-2 font-bold text-center">Заказчик</div>
        <div className="border-r border-b border-slate-400 p-2">
          ИП Игнатович Сергей Викторович<br/>
          224033 г. Брест, ул. Вульковская, 96А, кв. 28<br/>
          УНП 291830049<br/>
          р/с BY22PJCB30135063301000000933 ЦБУ 500 ОАО «Приорбанк»<br/>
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
  );
}
