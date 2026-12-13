import PizZip from 'pizzip';
import Docxtemplater from 'docxtemplater';
import { saveAs } from 'file-saver';
import html2pdf from 'html2pdf.js';

export function formatRussianDate(dateStr) {
  if (!dateStr) return '';
  const months = [
    'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
    'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
  ];
  const [year, month, day] = dateStr.split('-');
  return `«${day}» ${months[parseInt(month, 10) - 1]} ${year}`;
}

export async function generateWordDoc(templateName, outputFileName, data) {
  try {
    const response = await fetch(`/templates/${templateName}`);
    if (!response.ok) throw new Error(`Файл public/templates/${templateName} не найден`);
    
    const content = await response.arrayBuffer();
    const zip = new PizZip(content);
    const doc = new Docxtemplater(zip, { paragraphLoop: true, linebreaks: true });
    doc.render(data);

    const out = doc.getZip().generate({
      type: 'blob',
      mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    });

    const safeNumber = data.docNumber.replace(/\//g, '-');
    saveAs(out, `${outputFileName}_${safeNumber}.docx`);
  } catch (error) {
    alert('Ошибка: ' + error.message);
  }
}

export function generatePdfDoc(element, docNumber) {
  const safeNumber = docNumber.replace(/\//g, '-');
  const opt = {
    margin: 12,
    filename: `Договор_${safeNumber}.pdf`,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
  };
  html2pdf().set(opt).from(element).save();
}
