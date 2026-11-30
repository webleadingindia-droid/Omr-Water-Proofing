import type { Metadata } from 'next';
import { Sora, Inter } from 'next/font/google';
import './globals.css';
import { Navbar, Footer, StickyActionBar } from '@/components/Chrome';
import { company } from '@/data/company';
const sora = Sora({ subsets: ['latin'], variable: '--font-sora', display: 'swap' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.example.com'),
  title: 'OMR Water Proofing | Waterproofing Contractor in Delhi NCR',
  description: 'Terrace, basement, bathroom, tank and industrial waterproofing across Delhi, Noida, Gurgaon, Ghaziabad, Faridabad, Meerut and Hapur. Leak-Free. Built to Last.',
  alternates: { canonical: '/' },
  openGraph: { title: company.name, description: company.tagline, type: 'website' },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  const ld = { '@context': 'https://schema.org', '@type': 'HomeAndConstructionBusiness', name: company.name, telephone: company.phones[0], email: company.email,
    address: { '@type': 'PostalAddress', streetAddress: '12 Totti Chowk, Sadar Bazar', addressLocality: 'Delhi', postalCode: '110006', addressCountry: 'IN' }, areaServed: company.cities };
  return (<html lang="en" className={`${sora.variable} ${inter.variable}`}><body>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    <Navbar /><main className="overflow-x-clip">{children}</main><Footer /><StickyActionBar /></body></html>);
}
