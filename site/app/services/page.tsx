import type { Metadata } from 'next';
import ServicesClient from './ServicesClient';

export const metadata: Metadata = {
  title: 'Waterproofing Services in Delhi NCR | OMR Water Proofing',
  description: 'Explore our 18 waterproofing services for roofs, basements, bathrooms, and more across Delhi NCR.',
  alternates: { canonical: '/services/' },
};

export default function Page() {
  return <ServicesClient />;
}