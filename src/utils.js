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

export function formatShortDate(dateStr) {
  if (!dateStr) return '';
  const [year, month, day] = dateStr.split('-');
  return `${day}.${month}.${year}`;
}

export function numberToWordsRu(numInput) {
  const clean = String(numInput).replace(',', '.').replace(/[^0-9.]/g, '');
  const val = parseFloat(clean);
  if (isNaN(val) || val === 0) return 'ноль';

  const units = ['', 'один', 'два', 'три', 'четыре', 'пять', 'шесть', 'семь', 'восемь', 'девять'];
  const unitsFem = ['', 'одна', 'две', 'три', 'четыре', 'пять', 'шесть', 'семь', 'восемь', 'девять'];
  const teens = ['десять', 'одиннадцать', 'двенадцать', 'тринадцать', 'четырнадцать', 'пятнадцать', 'шестнадцать', 'семнадцать', 'восемнадцать', 'девятнадцать'];
  const tens = ['', '', 'двадцать', 'тридцать', 'сорок', 'пятьдесят', 'шестьдесят', 'семьдесят', 'восемьдесят', 'девяносто'];
  const hundreds = ['', 'сто', 'двести', 'триста', 'четыреста', 'пятьсот', 'шестьсот', 'семьсот', 'восемьсот', 'девятьсот'];

  function tripletToWords(n, isFem) {
    let res = [];
    const h = Math.floor(n / 100);
    const t = Math.floor((n % 100) / 10);
    const u = n % 10;
    if (h > 0) res.push(hundreds[h]);
    if (t === 1) {
      res.push(teens[u]);
    } else {
      if (t > 1) res.push(tens[t]);
      if (u > 0) res.push(isFem ? unitsFem[u] : units[u]);
    }
    return res.join(' ');
  }

  const intPart = Math.floor(val);
  const kopPart = Math.round((val - intPart) * 100);
  let words = [];

  const thousands = Math.floor(intPart / 1000);
  const rest = intPart % 1000;

  if (thousands > 0) {
    words.push(tripletToWords(thousands, true));
    const lastTwo = thousands % 100;
    const lastOne = thousands % 10;
    if (lastTwo >= 11 && lastTwo <= 19) words.push('тысяч');
    else if (lastOne === 1) words.push('тысяча');
    else if (lastOne >= 2 && lastOne <= 4) words.push('тысячи');
    else words.push('тысяч');
  }

  if (rest > 0 || intPart === 0) {
    words.push(intPart === 0 ? 'ноль' : tripletToWords(rest, false));
  }

  let result = words.filter(Boolean).join(' ');
  if (kopPart > 0) {
    result += ` руб. ${String(kopPart).padStart(2, '0')} коп.`;
  }
  return result;
}

export function formatMoney(numInput) {
  const clean = String(numInput).replace(',', '.').replace(/[^0-9.]/g, '');
  const val = parseFloat(clean);
  if (isNaN(val)) return '0,00';
  return val.toFixed(2).replace('.', ',');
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

    const safeNumber = (data.actNumber || data.docNumber).replace(/\//g, '-');
    saveAs(out, `${outputFileName}_${safeNumber}.docx`);
  } catch (error) {
    alert('Ошибка: ' + error.message);
  }
}

export function generatePdfDoc(element, docName) {
  const opt = {
    margin: 12,
    filename: `${docName}.pdf`,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
  };
  html2pdf().set(opt).from(element).save();
}
