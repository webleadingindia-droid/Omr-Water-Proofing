import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CheckCircle2, AlertTriangle, ShieldCheck, Layers, ListChecks } from 'lucide-react';
import { services } from '@/data/services';
import { content } from '@/data/serviceContent';
import { company } from '@/data/company';
import Visual from '@/components/Visual';
import ServiceCard from '@/components/ServiceCard';
import { Accordion, Button, PageHero, Reveal } from '@/components/ui';

// Required for `output: 'export'`: every slug is pre-rendered at build time.
export const dynamic = 'force-static';
export const dynamicParams = false;

export async function generateStaticParams() {
  return services.map(s => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = services.find(x => x.slug === params.slug);
  if (!s) return {};
  return {
    title: `${s.title} Waterproofing in Delhi NCR | OMR Water Proofing`,
    description: `${s.short} Free inspection in Delhi, Noida, Gurgaon, Ghaziabad and nearby.`,
    alternates: { canonical: `/services/${s.slug}/` },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  const s = services.find(x => x.slug === params.slug);
  const c = content[params.slug];
  if (!s || !c) notFound();

  const idx = services.findIndex(x => x.slug === s.slug);
  const related = [
    ...services.filter(x => x.slug !== s.slug && x.imageKey !== s.imageKey),
    ...services.filter(x => x.slug !== s.slug && x.imageKey === s.imageKey),
  ].slice(0, 3);
  const gal = [0, 1, 2, 3].map(n => `gallery-${((idx * 2 + n) % 12) + 1}`);
  const flip = idx % 2 === 1;
  const tel = `tel:${company.phones[0].replace(/\s/g, '')}`;
  const faqs = [...c.faq, { q: 'Is the inspection free?', a: 'Yes. Call or WhatsApp us and we will arrange a site visit in your city.' }];
  const ld = [
    { '@context': 'https://schema.org', '@type': 'Service', name: s.title, description: s.short, areaServed: company.cities, provider: { '@type': 'HomeAndConstructionBusiness', name: company.name, telephone: company.phones[0] } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Services', item: '/services/' }, { '@type': 'ListItem', position: 2, name: s.title }] },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero
        flip={flip}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services/' }, { label: s.title }]}
        eyebrow={`Service ${String(idx + 1).padStart(2, '0')} / ${services.length}`}
        title={s.title}
        sub={s.short}
        imageKey={s.imageKey}
      >
        <Button href={`/quote/?service=${s.slug}`}>Get Free Quote</Button>
        <Button href={tel} variant="ghost">Call {company.phones[0]}</Button>
      </PageHero>

      <div className="bg-mist">
        <div className="wrap sec grid gap-12 lg:grid-cols-[1fr_340px] lg:gap-14">
          <div className="min-w-0 space-y-16 lg:space-y-24">
            <section className="grid gap-5 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                <div className="h-full rounded-[1.75rem] border border-navy/10 bg-white p-7 sm:p-9">
                  <span className="mb-4 inline-flex items-center gap-2 rounded-lg bg-amber/15 px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#9a5b00]"><AlertTriangle size={14} />The problem</span>
                  <h2 className="h2 text-navy">What goes wrong</h2>
                  <p className="lead mt-4 text-navy/70">{c.problem}</p>
                </div>
              </Reveal>
              <Reveal delay={0.1} className="lg:col-span-5">
                <div className="h-full rounded-[1.75rem] bg-navy p-7 text-white sm:p-9">
                  <span className="mb-4 inline-flex items-center gap-2 rounded-lg bg-leaf/20 px-3 py-1 text-xs font-bold uppercase tracking-widest text-leaf"><ShieldCheck size={14} />Our solution</span>
                  <p className="font-head text-xl font-medium leading-snug sm:text-2xl">{c.solution}</p>
                </div>
              </Reveal>
            </section>

            <section>
              <p className="eyebrow">Process</p>
              <h2 className="h2 mb-8 text-navy">How we do it</h2>
              <ol className={`grid gap-4 sm:grid-cols-2 ${c.steps.length > 4 ? 'xl:grid-cols-3' : 'xl:grid-cols-4'}`}>
                {c.steps.map((t, n) => (
                  <Reveal key={t} delay={n * 0.06}>
                    <li className="relative h-full list-none overflow-hidden rounded-[1.5rem] border border-navy/10 bg-white p-6">
                      <span aria-hidden className="absolute -right-2 -top-4 font-head text-7xl font-extrabold text-ocean/[.07]">{n + 1}</span>
                      <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-ocean font-head font-bold text-white">{n + 1}</span>
                      <p className="relative mt-4 text-[15px] font-medium leading-relaxed text-navy">{t}</p>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </section>

            <section className="grid gap-5 md:grid-cols-2">
              <div className="rounded-[1.75rem] border border-navy/10 bg-white p-7 sm:p-9">
                <h2 className="mb-5 flex items-center gap-2 font-head text-2xl font-bold text-navy"><ListChecks className="text-leaf" />Benefits</h2>
                <ul className="space-y-3">{c.benefits.map(b => <li key={b} className="flex gap-3 text-navy/80"><CheckCircle2 className="mt-0.5 shrink-0 text-leaf" size={20} />{b}</li>)}</ul>
              </div>
              <div className="rounded-[1.75rem] border border-navy/10 bg-white p-7 sm:p-9">
                <h2 className="mb-5 flex items-center gap-2 font-head text-2xl font-bold text-navy"><Layers className="text-ocean" />Materials</h2>
                <ul className="flex flex-wrap gap-2">{c.materials.map(b => <li key={b} className="rounded-lg bg-ocean/10 px-3 py-2 text-sm font-medium text-ocean">{b}</li>)}</ul>
                <p className="mt-5 text-sm text-navy/60">Exact products are chosen after inspection, from brands such as Dr. Fixit, Sika and Fosroc.</p>
              </div>
            </section>

            <section>
              <p className="eyebrow">Projects</p>
              <h2 className="h2 mb-8 text-navy">Work gallery</h2>
              <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
                <div className="col-span-2 aspect-[16/10] overflow-hidden rounded-[1.5rem] md:aspect-auto md:row-span-2"><Visual k={gal[0]} fill /></div>
                {gal.slice(1).map(g => <div key={g} className="aspect-square overflow-hidden rounded-[1.25rem]"><Visual k={g} fill /></div>)}
              </div>
            </section>

            <section>
              <p className="eyebrow">FAQ</p>
              <h2 className="h2 mb-6 text-navy">Questions</h2>
              <Accordion items={faqs} />
            </section>

            <section>
              <h2 className="h2 mb-8 text-navy">Related services</h2>
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{related.map(r => <ServiceCard key={r.slug} s={r} />)}</div>
            </section>
          </div>

          <aside>
            <div className="sticky top-24 rounded-[1.75rem] bg-navy p-7 text-white shadow-2xl shadow-navy/30">
              <h2 className="font-head text-xl font-bold">Need {s.title.toLowerCase()} help?</h2>
              <p className="mt-2 text-sm text-white/70">Free inspection across Delhi NCR.</p>
              <div className="mt-5 grid gap-3">
                <Button href={`/quote/?service=${s.slug}`}>Get Free Quote</Button>
                <Button href={tel} variant="ghost">Call {company.phones[0]}</Button>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <section className="mesh grain relative overflow-hidden py-14 text-white">
        <div className="wrap relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <h2 className="h2 max-w-2xl">Get a free {s.title.toLowerCase()} quote</h2>
          <Button href={`/quote/?service=${s.slug}`}>Get Free Quote</Button>
        </div>
      </section>
    </>
  );
}