import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { areas } from '@/data/areas';
import Visual from '@/components/Visual';
import { PageHero } from '@/components/ui';
export const metadata: Metadata = { title: 'Areas We Serve | OMR Water Proofing', description: 'Waterproofing in Delhi, Noida, Greater Noida, Gurgaon, Ghaziabad, Faridabad, Meerut and Hapur.', alternates: { canonical: '/areas/' } };
export default function Page() {
  return (<><PageHero crumbs={[{ label: 'Home', href: '/' }, { label: 'Areas' }]} eyebrow="Coverage" title={<>Where we <span className="grad-text">work</span></>} sub="Eight cities across Delhi NCR and western Uttar Pradesh." />
    <section className="sec bg-mist"><div className="wrap grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{areas.map((a, n) => (<Link key={a.slug} href={`/areas/${a.slug}/`} className={`group relative isolate min-h-[280px] overflow-hidden rounded-[1.75rem] bg-navy ${n === 0 ? 'lg:col-span-2 lg:row-span-2 lg:min-h-[420px]' : ''}`}>
      <div className="absolute inset-0 transition duration-700 group-hover:scale-105"><Visual k={a.imageKey} fill /></div><div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-navy/10" />
      <span className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition group-hover:rotate-45 group-hover:bg-amber group-hover:text-navy"><ArrowUpRight size={18} /></span>
      <div className="absolute inset-x-0 bottom-0 p-6 text-white"><h2 className="font-head text-2xl font-bold">{a.name}</h2><p className="mt-1 text-sm text-white/75">{a.localities.slice(0, 3).join(', ')}</p></div></Link>))}</div></section></>);
}
