import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import ContactClient from './ContactClient'; // 👈 Naya client component import kiya

export const metadata: Metadata = { 
  title: 'Contact OMR Water Proofing | Delhi & Hapur', 
  description: 'Call, WhatsApp or visit our Sadar Bazar branch in Delhi.', 
  alternates: { canonical: '/contact/' } 
};

export default function Page() {
  return <ContactClient />;
}