import type { Field } from '../components/StepForm.astro';

/** Anfrage-Formular „Kostenlose Vorort-Besichtigung“ (/kontakt/) */
export const kontaktFields: Field[] = [
  { type: 'text', name: 'name', label: 'Ihr Name?', required: true },
  { type: 'radio', name: 'leistung', label: 'Um welche Leistung handelt es sich?', required: true,
    options: ['Grundreinigung (Frühlingsputz)', 'Fensterreinigung', 'Endreinigung', 'Büroreinigung', 'Hausreinigung', 'Sonstiges'] },
  { type: 'radio', name: 'rhythmus', label: 'In welchem Rhythmus benötigen Sie Unterstützung in Ihrem Zuhause/Büro?', required: true,
    options: ['Wöchentlich', 'mehrmals Wöchentlich', '14 Täglich', 'Monatlich', 'Einmalig', 'Sonstiges'] },
  { type: 'radio', name: 'flaeche', label: 'Wie groß ist die zu reinigende Fläche ungefähr?', required: true,
    options: ['1- 2 Zimmer', '3 - 4 Zimmer', '4 - 5 Zimmer', '5- 6 Zimmer', 'Einfamilienhaus', 'Büroräumlichkeiten'] },
  { type: 'radio', name: 'kontaktweg', label: 'Wie möchten Sie für den Erstkontakt kontaktiert werden?', required: true,
    options: ['E-Mail', 'Telefon', 'Buchung'] },
  { type: 'text', name: 'adresse', label: 'Wie lautet Ihre Adresse?', required: true },
  { type: 'text', name: 'plz', label: 'Wie lautet Ihre Postleitzahl (PLZ)?', required: true },
  { type: 'email', name: 'email', label: 'Ihre E-Mail-Adresse?', required: true },
  { type: 'tel', name: 'telefon', label: 'Ihre Telefonnummer?', required: true },
];

/** Bewerbungs-Formular (/kontakt-bewerber/) */
const fileHint = 'Akzeptierte Dateitypen: pdf, doc, docx, jpg, jpeg, png, Max. Dateigrösse: 10 MB.';
const accept = '.pdf,.doc,.docx,.jpg,.jpeg,.png';
export const bewerbungFields: Field[] = [
  { type: 'text', name: 'name', label: 'Ihr Name?', required: true },
  { type: 'radio', name: 'arbeitszeit', label: 'Wann würdest du am liebsten arbeiten?', required: true, options: ['ganztägig', 'vormittags', 'nachmittags'] },
  { type: 'text', name: 'pensum', label: 'Dein gewünschtes Pensum (Stunden pro Woche)' },
  { type: 'checkbox', name: 'tage', label: 'An welchem Tag?', options: ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'] },
  { type: 'radio', name: 'deutsch', label: 'Deine Deutschkenntnisse', options: ['A1', 'A2', 'B1', 'B2', 'C1', 'Muttersprache'] },
  { type: 'text', name: 'geburtsdatum', label: 'Dein Geburtsdatum', required: true, placeholder: 'TT.MM.JJJJ' },
  { type: 'radio', name: 'bewilligung', label: 'Deine Aufenthaltsbewilligung', options: ['CH', 'C', 'B', 'L', 'G'] },
  { type: 'text', name: 'start', label: 'Ab wann möchtest du bei uns anfangen?', required: true },
  { type: 'email', name: 'email', label: 'Deine E-Mail-Adresse', required: true },
  { type: 'tel', name: 'telefon', label: 'Deine Telefonnummer', required: true },
  { type: 'text', name: 'wohnort', label: 'Wohnort/PLZ', required: true },
  { type: 'file', name: 'lebenslauf', label: 'Dein Lebenslauf', hint: fileHint, accept },
  { type: 'file', name: 'unterlagen', label: 'Weitere Unterlagen', hint: 'z. B. Zeugnisse oder ein Anschreiben – freiwillig. ' + fileHint, accept },
  { type: 'consent', name: 'datenschutz', label: 'Datenschutz', required: true,
    text: 'Ich habe die <a href="__BASE__datenschutz/" target="_blank">Datenschutzerklärung</a> gelesen und bin damit einverstanden, dass meine Daten zur Bearbeitung meiner Bewerbung verwendet werden.' },
];
