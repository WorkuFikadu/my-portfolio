import { personalData } from '../portfolioData';

/**
 * Generates and downloads an RFC-compatible vCard 3.0 (.vcf) contact card
 * for one-tap saving on mobile and desktop address books.
 */
export function downloadWorkuVCard() {
  const { contact } = personalData;
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:Erena;Worku;Fikadu;;',
    `FN:${personalData.name}`,
    'ORG:Goldman Tech PLC',
    'TITLE:Software Developer & Technical Team Leader',
    `TEL;TYPE=CELL,VOICE:${contact.primaryPhone.replace(/\s+/g, '')}`,
    `TEL;TYPE=WORK,VOICE:${contact.altPhone1.replace(/\s+/g, '')}`,
    `TEL;TYPE=HOME,VOICE:${contact.altPhone2.replace(/\s+/g, '')}`,
    `EMAIL;TYPE=INTERNET,WORK:${contact.email}`,
    `ADR;TYPE=WORK:;;Jimma / Addis Ababa;;;Ethiopia`,
    `URL:${contact.github}`,
    `URL:${contact.linkedin}`,
    'URL:https://my-portfolio-psi-indol-75.vercel.app/',
    `NOTE:${personalData.bio}`,
    'END:VCARD'
  ];

  const blob = new Blob([lines.join('\r\n')], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Worku-Fikadu-GoldmanTech.vcf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
