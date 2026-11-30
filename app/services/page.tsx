import type { Metadata } from 'next';
import Link from 'next/link';
import ServiceBento from '@/components/ServiceBento';
import { PageHero, Button, Reveal } from '@/components/ui';
import { services } from '@/data/services';
import { wa } from '@/components/Chrome';
export const metadata: Metadata = { title: 'Waterproofing Services in Delhi NCR | OMR Water Proofing', description: 'Eighteen waterproofing services: terrace, basement, bathroom, tank, pool, industrial roofs, injection grouting and more.', alternates: { canonical: '/services/' } };
export default function Page() {
  return (<><PageHero crumbs={[{ label: 'Home', href: '/' }, { label: 'Services' }]} eyebrow="Services" title={<>Waterproofing for every part of your <span className="grad-text">building</span></>} sub="Pick your problem area. Each page explains the cause, the fix and how we test it.">
    <Button href="/quote/">Get Free Quote</Button><Button href={wa()} variant="wa" external>WhatsApp Us</Button></PageHero>
    <section className="sec bg-mist"><div className="wrap"><Reveal><ServiceBento /></Reveal>
      <nav aria-label="All services" className="mt-14 rounded-[1.75rem] border border-navy/10 bg-white p-6 sm:p-8"><h2 className="font-head text-xl font-bold text-navy">All {services.length} services at a glance</h2>
        <ul className="mt-4 grid gap-x-6 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">{services.map(s => <li key={s.slug}><Link href={`/services/${s.slug}/`} className="block py-1.5 text-[15px] text-navy/75 hover:text-ocean">{s.title}</Link></li>)}</ul></nav></div></section></>);
}
