import { company } from '@/data/company';

/** WhatsApp deep link. Lives outside the 'use client' Chrome file so server pages can call it too. */
export const wa = (t = 'Hello OMR Water Proofing, I need a free inspection.') =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(t)}`;

export const tel = (p: string) => `tel:${p.replace(/\s/g, '')}`;

/** Primary call link (used where the quote page used to be linked). */
export const call = tel(company.phones[0]);
