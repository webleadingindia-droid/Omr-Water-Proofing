import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { areas } from '@/data/areas';
import { services } from '@/data/services';
import { company } from '@/data/company';
import Visual from '@/components/Visual';
import ServiceCard from '@/components/ServiceCard';
import { Button, PageHero, Reveal } from '@/components/ui';
import { MapPin, AlertTriangle } from 'lucide-react';
import { wa, call } from '@/lib/links';
export const dynamicParams = false;
export function generateStaticParams() { return areas.map(a => ({ slug: a.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = areas.find(x => x.slug === slug); if (!a) return {};
  return { title: `Waterproofing Contractor in ${a.name} | OMR Water Proofing`, description: `Roof, terrace, bathroom, basement and industrial waterproofing in ${a.name}. Free inspection by OMR Water Proofing.`, alternates: { canonical: `/areas/${a.slug}/` } };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = areas.find(x => x.slug === slug); if (!a) notFound();
  const ld = [{ '@context': 'https://schema.org', '@type': 'HomeAndConstructionBusiness', name: company.name, areaServed: a.name, telephone: company.phones[0] },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Areas', item: '/areas/' }, { '@type': 'ListItem', position: 2, name: a.name }] }];
  return (<><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    <PageHero crumbs={[{ label: 'Home', href: '/' }, { label: 'Areas', href: '/areas/' }, { label: a.name }]} eyebrow={`Serving ${a.name}`} title={<>Waterproofing in <span className="grad-text">{a.name}</span></>} sub={a.intro} imageKey={a.imageKey}>
      <Button href={call}>Call for Free Inspection </Button><Button href={wa(`Hello OMR Water Proofing, I need a free inspection in ${a.name}.`)} variant="wa" external>WhatsApp Us</Button></PageHero>
    <section className="sec bg-mist"><div className="wrap grid gap-5 lg:grid-cols-12">
      <Reveal className="lg:col-span-7"><div className="h-full rounded-[1.75rem] border border-navy/10 bg-white p-7 sm:p-9"><h2 className="font-head text-2xl font-bold text-navy sm:text-3xl">Common problems in {a.name}</h2><ul className="mt-6 space-y-4">{a.issues.map(i => <li key={i} className="flex gap-3 text-navy/80"><AlertTriangle className="mt-0.5 shrink-0 text-amber" size={20} />{i}</li>)}</ul></div></Reveal>
      <Reveal delay={0.1} className="lg:col-span-5"><div className="h-full rounded-[1.75rem] bg-navy p-7 text-white sm:p-9"><h2 className="font-head text-2xl font-bold">Areas around {a.name}</h2><div className="mt-5 flex flex-wrap gap-2">{a.localities.map(l => <span key={l} className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-sm"><MapPin size={14} className="text-aqua" />{l}</span>)}</div><p className="mt-4 text-white/70">and nearby.</p><p className="mt-5 font-semibold text-aqua">{a.note}</p></div></Reveal></div></section>
    <section className="bg-white py-16 sm:py-20"><div className="wrap"><p className="eyebrow">Services</p><h2 className="h2 mb-10 text-navy">Popular services in {a.name}</h2><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{services.slice(0, 3).map(s => <ServiceCard key={s.slug} s={s} />)}</div></div></section></>);
}
