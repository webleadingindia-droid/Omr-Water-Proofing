import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { CLOSED_PAGES } from '@/lib/closed';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { posts } from '@/data/blog';
import Visual from '@/components/Visual';
import { PageHero } from '@/components/ui';
export const metadata: Metadata = { title: 'Waterproofing Tips & Guides | OMR Water Proofing', description: 'Practical guides on roof leaks, bathroom seepage and monsoon preparation.', alternates: { canonical: '/blog/' } };
export default function Page() {
  if ((CLOSED_PAGES as readonly string[]).includes('blog')) redirect('/'); // page closed (see lib/closed.ts)
  const [first, ...rest] = posts;
  return (<><PageHero crumbs={[{ label: 'Home', href: '/' }, { label: 'Blog' }]} eyebrow="Journal" title={<>Waterproofing <span className="grad-text">guides</span></>} sub="Practical advice from site inspections." />
    <section className="sec bg-mist"><div className="wrap">
      <Link href={`/blog/${first.slug}/`} className="card-arch card-arch-hover group grid overflow-hidden lg:grid-cols-12"><div className="relative aspect-[16/10] overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[420px]"><div className="absolute inset-0 transition duration-700 group-hover:scale-105"><Visual k={first.imageKey} fill /></div></div>
        <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-5"><p className="eyebrow">Featured · {first.date}</p><h2 className="font-head text-2xl font-bold leading-tight text-navy sm:text-4xl">{first.title}</h2><p className="mt-4 text-navy/65 sm:text-lg">{first.excerpt}</p><span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-ocean">Read article <ArrowUpRight size={18} /></span></div></Link>
      <div className="mt-6 grid gap-6 md:grid-cols-2">{rest.map(p => (<Link key={p.slug} href={`/blog/${p.slug}/`} className="card-arch card-arch-hover group overflow-hidden"><div className="relative aspect-[16/9] overflow-hidden"><div className="h-full w-full transition duration-700 group-hover:scale-105"><Visual k={p.imageKey} fill /></div></div><div className="p-6 sm:p-8"><p className="text-xs font-semibold uppercase tracking-widest text-ocean">{p.date}</p><h2 className="mt-2 font-head text-xl font-bold text-navy sm:text-2xl">{p.title}</h2><p className="mt-3 text-navy/65">{p.excerpt}</p></div></Link>))}</div></div></section></>);
}
