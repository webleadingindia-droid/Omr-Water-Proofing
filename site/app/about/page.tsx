import type { Metadata } from 'next';
import AboutPage from './AboutClient'; // 👈 Naya component import kiya

// Metadata yahan rahega (Server Component)
export const metadata: Metadata = { 
  title: 'About OMR Water Proofing | Delhi NCR Waterproofing Contractor', 
  description: 'A Startup India recognised waterproofing company with a Delhi branch and head office in Hapur.', 
  alternates: { canonical: '/about/' } 
};

export default function Page() {
  return <AboutPage />;
}