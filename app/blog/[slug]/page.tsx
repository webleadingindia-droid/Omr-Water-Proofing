import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { CLOSED_PAGES } from '@/lib/closed';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { posts } from '@/data/blog';
import { company } from '@/data/company';
import Visual from '@/components/Visual';
import { Button } from '@/components/ui';
import { ArrowLeft, ArrowRight } from 'lucide-react';
export const dynamicParams = false;
export function generateStaticParams() { return posts.map(p => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = posts.find(x => x.slug === slug); if (!p) return {};
  return { title: `${p.title} | OMR Water Proofing`, description: p.excerpt, alternates: { canonical: `/blog/${p.slug}/` }, openGraph: { title: p.title, description: p.excerpt, type: 'article' } };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  if ((CLOSED_PAGES as readonly string[]).includes('blog')) redirect('/'); // page closed (see lib/closed.ts)
  const { slug } = await params;
  const p = posts.find(x => x.slug === slug); if (!p) notFound();
  const idx = posts.findIndex(x => x.slug === p.slug); const next = posts[(idx + 1) % posts.length]; const prev = posts[(idx - 1 + posts.length) % posts.length]; const more = posts.filter(x => x.slug !== p.slug);
  const ld = { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, datePublished: p.date, author: { '@type': 'Organization', name: company.name } };
  return (<article><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    <header className="mesh grain relative overflow-hidden pb-24 pt-28 text-white sm:pt-36"><div className="wrap relative max-w-4xl"><nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/60"><Link href="/" className="hover:text-aqua">Home</Link> / <Link href="/blog/" className="hover:text-aqua">Blog</Link> / <span className="text-white/90">{p.date}</span></nav><h1 className="h1">{p.title}</h1><p className="lead mt-5 max-w-2xl text-white/75">{p.excerpt}</p></div></header>
    <div className="wrap -mt-14 max-w-5xl"><div className="aspect-[16/9] overflow-hidden rounded-[2rem] border-4 border-mist shadow-2xl shadow-navy/20"><Visual k={p.imageKey} fill /></div></div>
    <div className="mx-auto max-w-[44rem] px-5 pb-16 pt-12 sm:px-8"><div className="space-y-5 text-[1.0625rem] leading-[1.8] text-navy/80 sm:text-lg">{p.body.map((b, n) => <div key={n}>{b.h && <h2 className="mb-3 mt-10 font-head text-2xl font-bold text-navy sm:text-3xl">{b.h}</h2>}<p>{b.p}</p></div>)}</div>
      <div className="mt-12 rounded-[1.75rem] bg-navy p-7 text-white sm:p-9"><p className="mb-5 font-head text-xl font-semibold">Want an expert to check your building?</p><Button href="/quote/">Book a free inspection</Button></div>
      <nav aria-label="Article navigation" className="mt-10 grid gap-3 sm:grid-cols-2"><Link href={`/blog/${prev.slug}/`} className="rounded-2xl border border-navy/10 bg-white p-5 transition hover:border-ocean"><span className="flex items-center gap-1 text-xs font-semibold uppercase tracking-widest text-ocean"><ArrowLeft size={14} />Previous</span><b className="mt-1 block font-head text-navy">{prev.title}</b></Link><Link href={`/blog/${next.slug}/`} className="rounded-2xl border border-navy/10 bg-white p-5 text-right transition hover:border-ocean"><span className="flex items-center justify-end gap-1 text-xs font-semibold uppercase tracking-widest text-ocean">Next<ArrowRight size={14} /></span><b className="mt-1 block font-head text-navy">{next.title}</b></Link></nav></div>
    <section className="bg-white py-14"><div className="wrap"><h2 className="mb-8 font-head text-2xl font-bold text-navy">Related posts</h2><div className="grid gap-5 md:grid-cols-2">{more.map(m => <Link key={m.slug} href={`/blog/${m.slug}/`} className="card-arch card-arch-hover group flex overflow-hidden"><div className="w-2/5 shrink-0 overflow-hidden"><Visual k={m.imageKey} fill className="transition duration-700 group-hover:scale-105" /></div><div className="p-5"><p className="text-xs text-navy/50">{m.date}</p><h3 className="mt-1 font-head text-lg font-bold text-navy">{m.title}</h3></div></Link>)}</div></div></section></article>);
}
