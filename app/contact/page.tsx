import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { CLOSED_PAGES } from '@/lib/closed';
import ContactClient from './ContactClient'; // 👈 Naya client component import kiya

export const metadata: Metadata = { 
  title: 'Contact OMR Water Proofing | Delhi & Hapur', 
  description: 'Call, WhatsApp or visit our Sadar Bazar branch in Delhi.', 
  alternates: { canonical: '/contact/' } 
};

export default function Page() {
  if ((CLOSED_PAGES as readonly string[]).includes('contact')) redirect('/'); // page closed (see lib/closed.ts)
  return <ContactClient />;
}