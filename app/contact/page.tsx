import type { Metadata } from 'next';
import { Mail, MapPin, Phone, MessageCircle, ArrowUpRight } from 'lucide-react';
import { company } from '@/data/company';
import { Button, PageHero } from '@/components/ui';
import { wa } from '@/components/Chrome';
export const metadata: Metadata = { title: 'Contact OMR Water Proofing | Delhi & Hapur', description: 'Call, WhatsApp or visit our Sadar Bazar branch in Delhi.', alternates: { canonical: '/contact/' } };
export default function Page() {
  const row = 'flex gap-4 rounded-[1.25rem] border border-navy/10 bg-white p-5 transition hover:border-ocean';
  return (<><PageHero crumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} eyebrow="Contact" title={<>Let&apos;s fix your <span className="grad-text">leak</span></>} sub="Call, WhatsApp or visit. We reply fast on WhatsApp.">
    <Button href={wa()} variant="wa" external><MessageCircle size={18} />WhatsApp</Button><Button href="/quote/">Free Quote</Button></PageHero>
    <section className="sec bg-mist"><div className="wrap grid gap-8 lg:grid-cols-12"><div className="space-y-3 lg:col-span-5">
      <p className={row}><MapPin className="shrink-0 text-ocean" /><span><b className="text-navy">Delhi Branch</b><br /><span className="text-navy/70">{company.delhi}</span></span></p>
      <p className={row}><MapPin className="shrink-0 text-ocean" /><span><b className="text-navy">Head Office</b><br /><span className="text-navy/70">{company.head}</span></span></p>
      {company.phones.map(p => <a key={p} className={row} href={`tel:${p.replace(/\s/g, '')}`}><Phone className="shrink-0 text-ocean" /><span className="font-semibold text-navy">{p}</span></a>)}
      <a className={row} href={`mailto:${company.email}`}><Mail className="shrink-0 text-ocean" /><span className="break-all font-semibold text-navy">{company.email}</span></a>
      <a className="inline-flex min-h-[44px] items-center gap-1.5 pt-2 font-semibold text-ocean" href="https://www.google.com/maps/search/?api=1&query=OMR+Waterproofing+Sadar+Bazar+Delhi" target="_blank" rel="noopener noreferrer">Get directions <ArrowUpRight size={16} /></a></div>
      <div className="lg:col-span-7"><iframe title="Map to OMR Water Proofing" loading="lazy" className="h-80 w-full rounded-[1.75rem] border-0 shadow-xl shadow-navy/10 lg:h-full lg:min-h-[480px]" src="https://www.google.com/maps?q=Totti+Chowk+Sadar+Bazar+Delhi+110006&output=embed" /></div></div></section></>);
}
