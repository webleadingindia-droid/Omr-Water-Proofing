import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CheckCircle2, AlertTriangle, ShieldCheck, Layers, ListChecks, Clock, Calculator, Building2, ArrowLeft, ArrowRight, MessageCircle, Search, BadgeCheck } from 'lucide-react';
import { services } from '@/data/services';
import { content } from '@/data/serviceContent';
import { details } from '@/data/serviceDetails';
import { images } from '@/data/images';
import { company } from '@/data/company';
import { wa, tel as telHref } from '@/lib/links';
import Visual from '@/components/Visual';
import ServiceCard from '@/components/ServiceCard';
import LayerStack from '@/components/LayerStack';
import { Accordion, Button, PageHero, Reveal } from '@/components/ui';

export const dynamicParams = false;
const site = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.example.com';
/** Real work photos used in each service gallery (the service's own hero photo is skipped). */
const workPhotos = ['gallery-1', 'gallery-3', 'gallery-4', 'gallery-5', 'gallery-6', 'gallery-8', 'gallery-9', 'gallery-10', 'before-1', 'after-1', 'membrane', 'terrace'];

export function generateStaticParams() {
  return services.map(s => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find(x => x.slug === slug);
  if (!s) return {};
  return {
    title: `${s.title}${/waterproofing|proofing|repair|coating|grouting|sealing|membrane|flooring/i.test(s.title) ? '' : ' Waterproofing'} in Delhi NCR | OMR Water Proofing`,
    description: `${s.short} Process, materials, testing and FAQs. Free inspection in Delhi, Noida, Gurgaon, Ghaziabad and nearby.`,
    alternates: { canonical: `/services/${s.slug}/` },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = services.find(x => x.slug === slug);
  const c = content[slug];
  const det = details[slug];
  if (!s || !c || !det) notFound();

  const idx = services.findIndex(x => x.slug === s.slug);
  const prev = services[(idx - 1 + services.length) % services.length];
  const next = services[(idx + 1) % services.length];
  const related = [
    ...services.filter(x => x.slug !== s.slug && x.cat === s.cat),
    ...services.filter(x => x.slug !== s.slug && x.cat !== s.cat),
  ].slice(0, 3);
  const own = images[s.imageKey]?.src;
  const pool = workPhotos.filter(k => images[k]?.src && images[k].src !== own);
  const gal = [0, 1, 2, 3, 4].map(n => pool[(idx * 3 + n) % pool.length]);
  const flip = idx % 2 === 1;
  const phone = telHref(company.phones[0]);
  const faqs = [...c.faq, ...det.faq.map(([q, a]) => ({ q, a })), { q: 'Is the inspection free?', a: 'Yes. Call or WhatsApp us and we will arrange a site visit in your city.' }];

  const ld = [
    { '@context': 'https://schema.org', '@type': 'Service', name: s.title, description: det.intro, areaServed: company.cities, provider: { '@type': 'HomeAndConstructionBusiness', name: company.name, telephone: company.phones[0] } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Services', item: `${site}/services/` }, { '@type': 'ListItem', position: 2, name: s.title }] },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ];
  const facts = [
    [Clock, 'Typical duration', det.time],
    [Search, 'Inspection', 'Free site visit in Delhi NCR before any quote.'],
    [BadgeCheck, 'Verified', det.test],
  ] as const;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero
        flip={flip}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services/' }, { label: s.title }]}
        eyebrow={`Service ${String(idx + 1).padStart(2, '0')} / ${services.length} · ${s.cat}`}
        title={s.title}
        sub={s.short}
        imageKey={s.imageKey}
      >
        <Button href={`/quote/?service=${s.slug}`}>Get Free Quote</Button>
        <Button href={wa(`Hello OMR Water Proofing, I need help with ${s.title}.`)} variant="wa" external><MessageCircle size={18} />WhatsApp Us</Button>
        <Button href={phone} variant="ghost">Call {company.phones[0]}</Button>
      </PageHero>

      <div className="bg-mist">
        <div className="wrap sec grid gap-12 lg:grid-cols-[1fr_340px] lg:gap-14">
          <div className="min-w-0 space-y-16 lg:space-y-24">
            {/* Quick facts */}
            <section aria-label="At a glance" className="grid gap-4 md:grid-cols-3">
              {facts.map(([I, t, d], n) => (
                <Reveal key={t} delay={n * 0.06}>
                  <div className="h-full rounded-[1.5rem] border border-navy/10 bg-white p-5">
                    <span className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-ocean/10 text-ocean"><I size={20} /></span>
                    <p className="font-head text-xs font-semibold uppercase tracking-[.14em] text-ocean">{t}</p>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-navy/75">{d}</p>
                  </div>
                </Reveal>
              ))}
            </section>

            {/* Overview + signs */}
            <section className="grid gap-5 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                <div className="h-full rounded-[1.75rem] border border-navy/10 bg-white p-7 sm:p-9">
                  <p className="eyebrow">Overview</p>
                  <h2 className="h2 text-navy">About {s.title}</h2>
                  <p className="lead mt-4 text-navy/70">{det.intro}</p>
                </div>
              </Reveal>
              <Reveal delay={0.1} className="lg:col-span-5">
                <div className="h-full rounded-[1.75rem] border border-amber/30 bg-amber/10 p-7 sm:p-9">
                  <h2 className="mb-5 flex items-center gap-2 font-head text-xl font-bold text-navy"><AlertTriangle className="text-amber" size={22} />{det.signsTitle}</h2>
                  <ul className="space-y-3">{det.signs.map(x => <li key={x} className="flex gap-3 text-[15px] text-navy/80"><span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />{x}</li>)}</ul>
                </div>
              </Reveal>
            </section>

            {/* Problem + solution */}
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

            {/* System build-up */}
            <section>
              <p className="eyebrow">The system</p>
              <h2 className="h2 text-navy">How the system is built</h2>
              <p className="lead mb-8 mt-3 max-w-2xl text-navy/65">A cross-section from the exposed surface down to the structure. Exact products are confirmed after inspection.</p>
              <Reveal><LayerStack layers={det.layers} /></Reveal>
            </section>

            {/* Process */}
            <section>
              <p className="eyebrow">Process</p>
              <h2 className="h2 mb-8 text-navy">How we do it, step by step</h2>
              <ol className="relative space-y-4 before:absolute before:bottom-6 before:left-[19px] before:top-6 before:w-px before:bg-ocean/20 sm:before:left-[23px]">
                {det.steps.map(([t, d], n) => (
                  <li key={t} className="relative list-none">
                    <Reveal delay={n * 0.05} className="flex gap-4 sm:gap-6">
                      <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ocean font-head font-bold text-white shadow-lg shadow-ocean/25 sm:h-12 sm:w-12">{n + 1}</span>
                      <div className="flex-1 rounded-[1.5rem] border border-navy/10 bg-white p-5 sm:p-6">
                        <h3 className="font-head text-lg font-bold text-navy sm:text-xl">{t}</h3>
                        <p className="mt-1.5 text-[15px] leading-relaxed text-navy/70 sm:text-base">{d}</p>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </section>

            {/* Where / benefits / materials */}
            <section className="grid gap-5 md:grid-cols-2">
              <div className="rounded-[1.75rem] border border-navy/10 bg-white p-7 sm:p-9">
                <h2 className="mb-5 flex items-center gap-2 font-head text-2xl font-bold text-navy"><Building2 className="text-ocean" />Where we do it</h2>
                <ul className="space-y-3">{det.suited.map(b => <li key={b} className="flex gap-3 text-navy/80"><CheckCircle2 className="mt-0.5 shrink-0 text-ocean" size={20} />{b}</li>)}</ul>
              </div>
              <div className="rounded-[1.75rem] border border-navy/10 bg-white p-7 sm:p-9">
                <h2 className="mb-5 flex items-center gap-2 font-head text-2xl font-bold text-navy"><ListChecks className="text-leaf" />Benefits</h2>
                <ul className="space-y-3">{c.benefits.map(b => <li key={b} className="flex gap-3 text-navy/80"><CheckCircle2 className="mt-0.5 shrink-0 text-leaf" size={20} />{b}</li>)}</ul>
              </div>
              <div className="rounded-[1.75rem] border border-navy/10 bg-white p-7 sm:p-9 md:col-span-2">
                <h2 className="mb-5 flex items-center gap-2 font-head text-2xl font-bold text-navy"><Layers className="text-ocean" />Materials</h2>
                <ul className="flex flex-wrap gap-2">{c.materials.map(b => <li key={b} className="rounded-lg bg-ocean/10 px-3 py-2 text-sm font-medium text-ocean">{b}</li>)}</ul>
                <p className="mt-5 text-sm text-navy/60">Exact products are chosen after inspection. We work with materials from brands such as Dr. Fixit, Sika and Fosroc.</p>
              </div>
            </section>

            {/* Testing + cost */}
            <section className="grid gap-5 md:grid-cols-2">
              <div className="rounded-[1.75rem] bg-navy p-7 text-white sm:p-9">
                <h2 className="mb-4 flex items-center gap-2 font-head text-2xl font-bold"><BadgeCheck className="text-leaf" />Testing before handover</h2>
                <p className="leading-relaxed text-white/80">{det.test}</p>
                <p className="mt-4 flex items-start gap-2 border-t border-white/10 pt-4 text-sm text-white/60"><Clock size={16} className="mt-0.5 shrink-0 text-aqua" /><span>{det.time}</span></p>
              </div>
              <div className="rounded-[1.75rem] border border-navy/10 bg-white p-7 sm:p-9">
                <h2 className="mb-4 flex items-center gap-2 font-head text-2xl font-bold text-navy"><Calculator className="text-amber" />What affects the price</h2>
                <ul className="space-y-2.5">{det.cost.map(x => <li key={x} className="flex gap-3 text-navy/80"><span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />{x}</li>)}</ul>
                <p className="mt-4 text-sm text-navy/60">You get a written quote after the free inspection.</p>
              </div>
            </section>

            {/* Gallery */}
            <section>
              <p className="eyebrow">Projects</p>
              <h2 className="h2 mb-8 text-navy">Work gallery</h2>
              <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
                <div className="col-span-2 aspect-[16/10] overflow-hidden rounded-[1.5rem] md:aspect-auto md:row-span-2"><Visual k={gal[0]} fill /></div>
                {gal.slice(1).map(g => <div key={g} className="aspect-square overflow-hidden rounded-[1.25rem]"><Visual k={g} fill /></div>)}
              </div>
              <p className="mt-3 text-sm text-navy/55"><Link href="/projects/" className="font-semibold text-ocean hover:underline">See all projects →</Link></p>
            </section>

            {/* FAQ */}
            <section>
              <p className="eyebrow">FAQ</p>
              <h2 className="h2 mb-6 text-navy">Questions about {s.title}</h2>
              <Accordion items={faqs} />
            </section>

            {/* Related */}
            <section>
              <h2 className="h2 mb-8 text-navy">Related services</h2>
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{related.map(r => <ServiceCard key={r.slug} s={r} />)}</div>
            </section>

            {/* Prev / next */}
            <nav aria-label="Service navigation" className="grid gap-3 sm:grid-cols-2">
              <Link href={`/services/${prev.slug}/`} className="rounded-2xl border border-navy/10 bg-white p-5 transition hover:border-ocean"><span className="flex items-center gap-1 text-xs font-semibold uppercase tracking-widest text-ocean"><ArrowLeft size={14} />Previous</span><b className="mt-1 block font-head text-navy">{prev.title}</b></Link>
              <Link href={`/services/${next.slug}/`} className="rounded-2xl border border-navy/10 bg-white p-5 text-right transition hover:border-ocean"><span className="flex items-center justify-end gap-1 text-xs font-semibold uppercase tracking-widest text-ocean">Next<ArrowRight size={14} /></span><b className="mt-1 block font-head text-navy">{next.title}</b></Link>
            </nav>
          </div>

          {/* Sidebar */}
          <aside>
            <div className="sticky top-24 space-y-5">
              <div className="rounded-[1.75rem] bg-navy p-7 text-white shadow-2xl shadow-navy/30">
                <h2 className="font-head text-xl font-bold">Help with {s.title}?</h2>
                <p className="mt-2 text-sm text-white/70">Free inspection across Delhi NCR.</p>
                <div className="mt-5 grid gap-3">
                  <Button href={`/quote/?service=${s.slug}`}>Get Free Quote</Button>
                  <Button href={wa(`Hello OMR Water Proofing, I need help with ${s.title}.`)} variant="wa" external><MessageCircle size={18} />WhatsApp Us</Button>
                  <Button href={phone} variant="ghost">Call {company.phones[0]}</Button>
                </div>
              </div>
              <div className="hidden rounded-[1.75rem] border border-navy/10 bg-white p-5 lg:block">
                <h2 className="mb-3 font-head text-sm font-bold uppercase tracking-widest text-navy">All services</h2>
                <ul className="max-h-72 space-y-0.5 overflow-y-auto pr-1 text-sm">
                  {services.map(x => <li key={x.slug}><Link href={`/services/${x.slug}/`} aria-current={x.slug === s.slug ? 'page' : undefined} className={`block rounded-lg px-3 py-1.5 transition ${x.slug === s.slug ? 'bg-ocean/10 font-semibold text-ocean' : 'text-navy/70 hover:bg-mist hover:text-ocean'}`}>{x.title}</Link></li>)}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <section className="mesh grain relative overflow-hidden py-14 text-white">
        <div className="wrap relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <h2 className="h2 max-w-2xl">Get a free quote for {s.title}</h2>
          <Button href={`/quote/?service=${s.slug}`}>Get Free Quote</Button>
        </div>
      </section>
    </>
  );
}
