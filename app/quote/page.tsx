import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { CLOSED_PAGES } from '@/lib/closed';
import { ClipboardCheck, MessageCircle, Droplets } from 'lucide-react';
import QuoteForm from '@/components/QuoteForm';
import { PageHero } from '@/components/ui';
export const metadata: Metadata = { title: 'Get a Free Waterproofing Quote | OMR Water Proofing', description: 'Tell us about your leak and get a free inspection and written quote in Delhi NCR.', alternates: { canonical: '/quote/' } };
export default function Page() {
  if ((CLOSED_PAGES as readonly string[]).includes('quote')) redirect('/'); // page closed (see lib/closed.ts)
  const pts = [[ClipboardCheck, 'Free inspection', 'We visit, trace the cause and explain it.'], [MessageCircle, 'Reply on WhatsApp', 'Your details open in WhatsApp for a fast reply.'], [Droplets, 'Written quote', 'Clear scope and price before work begins.']] as const;
  return (<><PageHero crumbs={[{ label: 'Home', href: '/' }, { label: 'Free quote' }]} eyebrow="Free quote" title={<>Get a free <span className="grad-text">quote</span></>} sub="Share a few details. Your message opens in WhatsApp so we can reply directly." />
    <section className="sec bg-mist"><div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-14"><div className="lg:col-span-7"><QuoteForm /></div>
      <ul className="space-y-4 lg:col-span-5">{pts.map(([I, t, d]) => <li key={t} className="flex gap-4 rounded-[1.5rem] border border-navy/10 bg-white p-5"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ocean/10 text-ocean"><I /></span><span><b className="font-head text-navy">{t}</b><span className="block text-[15px] text-navy/65">{d}</span></span></li>)}</ul></div></section></>);
}
