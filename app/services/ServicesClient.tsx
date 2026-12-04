'use client';
import { useState } from 'react';
import { MessageCircle, Phone, Search, FileText, Hammer, BadgeCheck } from 'lucide-react';
import { Accordion, Button, PageHero, Reveal, SectionHeading } from '@/components/ui';
import ServiceCard from '@/components/ServiceCard';
import { wa, tel, call } from '@/lib/links';
import { services, categories } from '@/data/services';
import { faqs } from '@/data/faqs';
import { company } from '@/data/company';

const steps = [
  [Search, 'Inspect', 'We visit, trace the cause of the leak or damp and explain it in plain words.'],
  [FileText, 'Quote', 'You get a written scope and price before any work begins.'],
  [Hammer, 'Treat', 'We prepare the surface, repair the cracks and apply the chosen system.'],
  [BadgeCheck, 'Test', 'We test the finished work (flood, ponding or fill test) before handover.'],
] as const;

export default function ServicesClient() {
  const [cat, setCat] = useState('All');
  const list = services.filter(s => cat === 'All' || s.cat === cat);
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Services' }]}
        eyebrow="Services"
        title={<>Waterproofing <span className="grad-text">services</span></>}
        sub={`${services.length} services, one inspection-first approach. Choose by the part of your building that worries you.`}
      >
        <Button href={call}>Call for Free Quote</Button>
        <Button href={wa()} variant="wa" external><MessageCircle size={18} />WhatsApp Us</Button>
      </PageHero>

      <section className="sec bg-mist">
        <div className="wrap">
          <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter services by type">
            {categories.map(c => (
              <button
                key={c}
                aria-pressed={cat === c}
                onClick={() => setCat(c)}
                className={`min-h-[44px] rounded-xl px-5 text-sm font-semibold transition ${cat === c ? 'bg-navy text-white shadow-lg' : 'border border-navy/15 bg-white text-navy hover:border-ocean hover:text-ocean'}`}
              >
                {c}
              </button>
            ))}
          </div>
          <p className="mb-6 text-sm text-navy/60" aria-live="polite">Showing {list.length} of {services.length} services</p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((s, n) => (
              <Reveal key={s.slug} delay={(n % 3) * 0.06} className="h-full"><ServiceCard s={s} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="wrap">
          <SectionHeading eyebrow="How we work" title="Every job follows the same four steps" sub="Whatever the service, you know the cause, the price and the test result before we leave." />
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([I, t, d], n) => (
              <li key={t} className="list-none">
                <Reveal delay={n * 0.07} className="relative h-full overflow-hidden rounded-[1.75rem] border border-navy/10 bg-mist p-6">
                  <span aria-hidden className="absolute -right-2 -top-4 font-head text-7xl font-extrabold text-ocean/[.07]">{n + 1}</span>
                  <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-ocean text-white"><I size={22} /></span>
                  <h3 className="relative mt-4 font-head text-xl font-bold text-navy">{t}</h3>
                  <p className="relative mt-2 text-[15px] leading-relaxed text-navy/70">{d}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec bg-mist">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="eyebrow">FAQ</p>
            <h2 className="h2 text-navy">Common questions</h2>
            <p className="lead mt-4 text-navy/65">Not sure which service fits your problem? We will tell you after a free inspection.</p>
          </div>
          <div className="lg:col-span-8"><Accordion items={faqs} /></div>
        </div>
      </section>

      <section className="mesh grain relative overflow-hidden py-16 text-white sm:py-20">
        <div className="wrap relative text-center">
          <h2 className="h2 mx-auto max-w-3xl">Not sure what your building needs?</h2>
          <p className="lead mx-auto mt-4 max-w-xl text-white/75">Send a photo on WhatsApp or book a free inspection. We will find the cause first.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href={call}>Call for Free Quote</Button>
            <Button href={wa()} variant="wa" external><MessageCircle size={18} />WhatsApp Us</Button>
            <Button href={tel(company.phones[0])} variant="ghost"><Phone size={18} />{company.phones[0]}</Button>
          </div>
        </div>
      </section>
    </>
  );
}
