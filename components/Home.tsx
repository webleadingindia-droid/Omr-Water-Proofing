'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useInView, useTransform, useReducedMotion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Search, Stethoscope, Hammer, Droplet, KeyRound, Phone, MessageCircle, MapPin, ClipboardCheck, Layers, HardHat, Droplets, FileText, MapPinned, ChevronLeft, ChevronRight, ArrowRight, ArrowUpRight, Quote, CheckCircle2, AlertTriangle } from 'lucide-react';
import Visual from './Visual';
import Lightbox from './Lightbox';
import ServiceBento from './ServiceBento';
import { Accordion, Button, Reveal, SectionHeading, Waves } from './ui';
import { wa, call } from '@/lib/links';
import { company } from '@/data/company';
import { faqs } from '@/data/faqs';
import { testimonials } from '@/data/testimonials';
import { projects } from '@/data/projects';

/* ───────────── 01 HERO ───────────── */
export function Hero() {
  const reduce = useReducedMotion(); const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 600], [0, reduce ? 0 : -40]); const y2 = useTransform(scrollY, [0, 600], [0, reduce ? 0 : 50]);
  return (<section className="mesh grain relative overflow-hidden text-white">
    <div aria-hidden className="sheen absolute -left-32 top-1/3 h-[420px] w-[420px] rounded-full bg-ocean/40 blur-[110px]" />
    <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-aqua/50 to-transparent" />
    <div className="wrap relative grid items-center gap-10 pb-28 pt-28 sm:pt-32 lg:min-h-[min(860px,100svh)] lg:grid-cols-12 lg:gap-8 lg:pb-32 lg:pt-36">
      <div className="lg:col-span-6 xl:col-span-6">
        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass mb-6 inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-[13px] font-medium"><ShieldCheck size={16} className="text-leaf" />Startup India recognised (DPIIT)</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.05 }} className="display">Stop <span className="grad-text">Leaks.</span><br />Protect Your <span className="grad-text">Property.</span></motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 }} className="lead mt-6 max-w-xl text-white/75">Professional waterproofing for residential, commercial and industrial properties: terraces, basements, bathrooms, tanks and roofs across Delhi NCR. <span className="text-white">{company.tagline}</span></motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.25 }} className="mt-8 flex flex-col gap-3 sm:flex-row"><Button href={call}>Call for Free Inspection <ArrowRight size={18} /></Button><Button href={wa()} variant="wa" external><MessageCircle size={18} />WhatsApp Us</Button></motion.div>
        <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-6 text-sm"><div><dt className="font-head text-2xl font-bold">18</dt><dd className="text-white/60">Services</dd></div><div><dt className="font-head text-2xl font-bold">8</dt><dd className="text-white/60">Cities</dd></div><div><dt className="font-head text-2xl font-bold">Free</dt><dd className="text-white/60">Inspection</dd></div></dl>
      </div>
      {/* Desktop: layered image composition */}
      <div className="relative hidden h-[600px] lg:col-span-6 lg:block">
        <motion.div style={{ y: y1 }} className="absolute right-0 top-0 h-[400px] w-[72%] overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl shadow-black/50"><Visual k="hero" fill /><div className="absolute inset-0 bg-gradient-to-tr from-navy/50 via-transparent to-transparent" /></motion.div>
        <motion.div style={{ y: y2 }} className="absolute bottom-0 left-0 h-[270px] w-[44%] overflow-hidden rounded-[1.75rem] border-4 border-navy shadow-2xl shadow-black/50"><Visual k="terrace" fill /></motion.div>
        <motion.div style={{ y: y1 }} className="absolute bottom-6 right-0 h-[190px] w-[36%] overflow-hidden rounded-[1.5rem] border-4 border-navy shadow-2xl shadow-black/50"><Visual k="basement" fill /></motion.div>
        <div className="glass animate-float absolute left-[2%] top-[14%] flex items-center gap-3 rounded-2xl p-4"><span className="grid h-10 w-10 place-items-center rounded-xl bg-leaf/20 text-leaf"><CheckCircle2 /></span><div><b className="block text-sm">Water-tested handover</b><span className="text-xs text-white/60">Every system, before sign-off</span></div></div>
        <div className="glass absolute right-[4%] top-[-2%] rounded-2xl px-4 py-3 [animation-delay:-3s] animate-float"><b className="font-head text-xl">Delhi NCR</b><span className="block text-xs text-white/60">& western UP</span></div>
      </div>
      {/* Mobile: stacked composition */}
      <div className="relative lg:hidden"><div className="overflow-hidden rounded-[1.75rem] border border-white/15 shadow-2xl shadow-black/40"><div className="aspect-[4/3]"><Visual k="hero" fill /></div></div>
        <div className="glass absolute -bottom-5 left-4 right-4 flex items-center justify-between rounded-2xl p-4 text-sm"><span className="flex items-center gap-2"><CheckCircle2 size={20} className="text-leaf" />Water-tested handover</span><span className="text-white/60">Delhi NCR</span></div></div>
    </div><Waves /></section>);
}

/* ───────────── 02 TRUST STRIP ───────────── */
export function TrustMarquee() {
  const row = [...company.brands, 'Startup India', ...company.brands, 'Startup India'];
  return (<div className="border-y border-white/10 bg-navy py-5" aria-label="Materials we work with">
    <div className="wrap flex items-center gap-6"><p className="hidden shrink-0 text-xs font-semibold uppercase tracking-[.18em] text-white/50 md:block">Materials we work with</p>
      <div className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="flex w-max animate-marquee items-center gap-12 font-head text-lg font-semibold text-white/55">{row.map((b, n) => b === 'Startup India'
          ? <span key={n} className="flex items-center gap-2 rounded-lg border border-leaf/40 bg-leaf/10 px-3 py-1 text-sm text-leaf"><ShieldCheck size={15} />Startup India recognised</span> : <span key={n}>{b}</span>)}</div></div></div></div>);
}

/* ───────────── 03 SERVICES ───────────── */
export function ServicesBento() {
  return (<section className="sec bg-mist"><div className="wrap">
    <div className="mb-10 flex flex-col justify-between gap-6 sm:mb-14 lg:flex-row lg:items-end"><div className="max-w-2xl"><p className="eyebrow">Services</p><h2 className="h2 text-navy">Every leak has a <span className="grad-text-blue">fix</span></h2></div>
      <div className="max-w-md"><p className="lead text-navy/65">Eighteen services, one inspection-first approach. Pick the part of your building that worries you.</p><Link href="/services/" className="mt-3 inline-flex items-center gap-1.5 font-semibold text-ocean">View all services <ArrowUpRight size={18} /></Link></div></div>
    <ServiceBento /></div></section>);
}

/* ───────────── 04 LEAK DIAGRAM ───────────── */
const spots = [
  { id: 'roof', label: 'Roof / Terrace', slug: 'terrace-roof-waterproofing', x: 215, y: 92, problem: 'Hairline cracks and failed wall-slab junctions on an exposed slab let monsoon water seep into the ceiling below.', fix: 'We repair the slab, round off the junctions, apply a full-coverage membrane and flood-test before handover.' },
  { id: 'wall', label: 'Exterior Walls', slug: 'wall-damp-proofing', x: 408, y: 205, problem: 'Rain driven into cracked plaster and rising moisture cause damp patches, peeling paint and salt marks.', fix: 'We trace the entry path, treat the plaster and apply a protective damp-proof system.' },
  { id: 'bath', label: 'Bathroom', slug: 'bathroom-toilet-waterproofing', x: 185, y: 236, problem: 'Seepage through floor and pipe joints shows up as ceiling stains in the room below.', fix: 'We strip back to the slab, treat joints and corners, apply the membrane and test with ponded water.' },
  { id: 'base', label: 'Basement', slug: 'basement-waterproofing', x: 262, y: 372, problem: 'Groundwater pressure pushes moisture through walls and floor slabs, causing seepage and musty air.', fix: 'We choose a positive or negative-side system after inspection and seal active leaks with grouting.' },
  { id: 'tank', label: 'Water Tank', slug: 'water-tank-waterproofing', x: 365, y: 44, problem: 'Seepage through tank walls and floor wastes water and weakens the structure beneath.', fix: 'We apply a potable-safe lining system and test the tank before it goes back into use.' },
];
export function LeakMap() {
  const [sel, setSel] = useState(spots[0]); const on = (id: string) => sel.id === id;
  const hl = 'transition-opacity duration-500';
  return (<section className="mesh grain relative overflow-hidden py-16 text-white sm:py-20 lg:py-28"><div className="wrap relative">
    <SectionHeading dark eyebrow="Leak diagram" title="Where does your building leak?" sub="Select a hotspot to see the typical problem, how we fix it, and the matching service." />
    <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-7"><div className="relative mx-auto w-full max-w-[640px] select-none" style={{ aspectRatio: '520/420' }}>
        <svg viewBox="0 0 520 420" className="absolute inset-0 h-full w-full" role="img" aria-label="Cross-section of a building showing roof, walls, bathroom, basement and water tank">
          <defs><linearGradient id="gw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity=".1" /><stop offset="1" stopColor="#ffffff" stopOpacity=".03" /></linearGradient><linearGradient id="gs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#22D3EE" stopOpacity=".25" /><stop offset="1" stopColor="#0B5ED7" stopOpacity=".15" /></linearGradient></defs>
          <rect x="0" y="332" width="520" height="88" fill="url(#gs)" /><path d="M0 332H520" stroke="#22D3EE" strokeOpacity=".5" strokeDasharray="4 6" />
          <rect x="110" y="96" width="300" height="236" rx="4" fill="url(#gw)" stroke="#fff" strokeOpacity=".35" strokeWidth="1.5" />
          <rect x="110" y="332" width="300" height="76" rx="4" fill="#06172F" stroke="#fff" strokeOpacity=".35" strokeWidth="1.5" />
          <rect x="96" y="82" width="328" height="16" rx="3" fill="#0B5ED7" /><rect x="96" y="70" width="14" height="14" fill="#0B5ED7" /><rect x="410" y="70" width="14" height="14" fill="#0B5ED7" />
          <path d="M110 214H410M110 272H410" stroke="#fff" strokeOpacity=".22" />
          <rect x="330" y="30" width="70" height="40" rx="6" fill="#22D3EE" fillOpacity=".35" stroke="#22D3EE" /><path d="M340 50q10-6 20 0t20 0" stroke="#fff" strokeOpacity=".7" fill="none" /><path d="M350 70v12M380 70v12" stroke="#22D3EE" strokeOpacity=".7" />
          <rect x="140" y="226" width="90" height="46" rx="4" fill="#ffffff14" stroke="#fff" strokeOpacity=".4" /><circle cx="160" cy="240" r="6" fill="none" stroke="#fff" strokeOpacity=".5" /><path d="M190 262h30" stroke="#fff" strokeOpacity=".5" />
          {[[260, 128], [330, 128], [150, 128], [260, 232], [330, 232], [150, 290], [260, 290], [330, 290]].map(([x, y]) => <rect key={`${x}${y}`} x={x} y={y} width="44" height="30" rx="3" fill="#fff" fillOpacity=".08" stroke="#fff" strokeOpacity=".25" />)}
          <path d="M150 360h220M150 384h220" stroke="#22D3EE" strokeOpacity=".4" strokeDasharray="3 5" />
          {/* highlights */}
          <rect x="94" y="68" width="334" height="32" rx="6" fill="#FF9F1C" fillOpacity=".25" stroke="#FF9F1C" strokeWidth="2" className={`${hl} ${on('roof') ? 'opacity-100' : 'opacity-0'}`} />
          <rect x="396" y="100" width="18" height="230" rx="4" fill="#FF9F1C" fillOpacity=".3" stroke="#FF9F1C" strokeWidth="2" className={`${hl} ${on('wall') ? 'opacity-100' : 'opacity-0'}`} />
          <rect x="136" y="220" width="98" height="56" rx="6" fill="#FF9F1C" fillOpacity=".25" stroke="#FF9F1C" strokeWidth="2" className={`${hl} ${on('bath') ? 'opacity-100' : 'opacity-0'}`} />
          <rect x="112" y="334" width="296" height="72" rx="4" fill="#FF9F1C" fillOpacity=".22" stroke="#FF9F1C" strokeWidth="2" className={`${hl} ${on('base') ? 'opacity-100' : 'opacity-0'}`} />
          <rect x="326" y="26" width="78" height="48" rx="8" fill="#FF9F1C" fillOpacity=".25" stroke="#FF9F1C" strokeWidth="2" className={`${hl} ${on('tank') ? 'opacity-100' : 'opacity-0'}`} />
          <g className="sheen" fill="#22D3EE"><circle cx="196" cy="108" r="2.5" /><circle cx="208" cy="116" r="2" /><circle cx="262" cy="350" r="2.5" /><circle cx="250" cy="392" r="2" /></g>
        </svg>
        {spots.map(s => (<button key={s.id} onClick={() => setSel(s)} aria-pressed={on(s.id)} aria-label={s.label} style={{ left: `${(s.x / 520) * 100}%`, top: `${(s.y / 420) * 100}%` }} className="group absolute z-10 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center">
          <span className={`absolute h-9 w-9 rounded-full ${on(s.id) ? 'bg-amber/40' : 'bg-aqua/30'} animate-ping`} style={{ animationDuration: '2.4s' }} />
          <span className={`relative grid h-7 w-7 place-items-center rounded-full border-2 border-white text-[11px] font-bold text-navy shadow-lg transition ${on(s.id) ? 'scale-110 bg-amber' : 'bg-aqua group-hover:scale-110'}`}>{spots.indexOf(s) + 1}</span></button>))}
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-2 lg:hidden">{spots.map((s, n) => <button key={s.id} onClick={() => setSel(s)} aria-pressed={on(s.id)} className={`min-h-[44px] rounded-xl px-4 text-sm font-semibold transition ${on(s.id) ? 'bg-amber text-navy' : 'bg-white/10 text-white'}`}>{n + 1}. {s.label}</button>)}</div></div>
      <div className="lg:col-span-5"><div className="mb-4 hidden flex-wrap gap-2 lg:flex">{spots.map((s, n) => <button key={s.id} onClick={() => setSel(s)} aria-pressed={on(s.id)} className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${on(s.id) ? 'bg-amber text-navy' : 'bg-white/10 text-white hover:bg-white/20'}`}>{n + 1}. {s.label}</button>)}</div>
        <AnimatePresence mode="wait"><motion.div key={sel.id} role="status" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }} className="rounded-[1.75rem] border border-white/15 bg-white/[.07] p-6 backdrop-blur-md sm:p-8">
          <h3 className="font-head text-2xl font-bold sm:text-3xl">{sel.label}</h3>
          <div className="mt-5 flex gap-3"><AlertTriangle className="mt-0.5 shrink-0 text-amber" size={20} /><div><b className="text-sm uppercase tracking-wider text-amber">The problem</b><p className="mt-1 text-white/80">{sel.problem}</p></div></div>
          <div className="mt-5 flex gap-3"><CheckCircle2 className="mt-0.5 shrink-0 text-leaf" size={20} /><div><b className="text-sm uppercase tracking-wider text-leaf">Our fix</b><p className="mt-1 text-white/80">{sel.fix}</p></div></div>
          <div className="mt-7"><Button href={`/services/${sel.slug}/`} className="w-full sm:w-auto">See the fix <ArrowRight size={18} /></Button></div></motion.div></AnimatePresence></div>
    </div></div></section>);
}

/* ───────────── 05 WHY OMR ───────────── */
export function WhyUs() {
  const items = [[ClipboardCheck, 'Inspection before treatment', 'We trace the real source of moisture before recommending anything.'], [Layers, 'Premium chemicals & membranes', 'Systems chosen per surface, not one product for every job.'], [HardHat, 'Trained application crew', 'Careful surface preparation and application by a trained crew.'], [Droplets, 'Water-tested handover', 'Flood or spray testing before we sign the work off.'], [FileText, 'Transparent written quote', 'A clear written scope and price before work begins.'], [MapPinned, 'Delhi NCR local support', 'A Delhi branch and Hapur head office keep us close.']] as const;
  return (<section className="sec bg-white"><div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
    <Reveal className="relative lg:col-span-5"><div className="relative"><div aria-hidden className="absolute -bottom-4 -right-4 h-full w-full rounded-[2.5rem] border-2 border-aqua/40" />
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-2xl shadow-navy/20"><Visual k="team" fill pos="40% center" /><div className="absolute inset-0 bg-gradient-to-t from-navy/50 to-transparent" /></div>
      <div className="absolute -left-3 bottom-8 rounded-2xl bg-navy p-4 text-white shadow-xl sm:-left-6"><ShieldCheck className="mb-1 text-leaf" /><b className="block font-head">Inspection first</b><span className="text-xs text-white/60">Then treat. Then test.</span></div></div></Reveal>
    <div className="lg:col-span-7"><p className="eyebrow">Why OMR</p><h2 className="h2 mb-10 text-navy">Why property owners choose <span className="grad-text-blue">OMR</span></h2>
      <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">{items.map(([Icon, t, d], n) => <Reveal key={t} delay={n * 0.05}><div className="flex gap-4"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ocean/10 text-ocean"><Icon size={22} /></span><div><h3 className="font-head text-lg font-semibold text-navy">{t}</h3><p className="mt-1 text-[15px] leading-relaxed text-navy/65">{d}</p></div></div></Reveal>)}</div></div></div></section>);
}

/* ───────────── 06 PROCESS ───────────── */
export function Process() {
  const ref = useRef(null); const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 65%'] }); const p = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });
  const steps = [[Search, 'Inspect', 'Site visit, moisture checks, leak mapping.'], [Stethoscope, 'Diagnose', 'We explain the cause and the right system.'], [Hammer, 'Treat', 'Surface prep and application by our crew.'], [Droplet, 'Test', 'Flood or spray test before sign-off.'], [KeyRound, 'Handover', 'Walkthrough and care guidance.']] as const;
  return (<section className="sec bg-mist"><div className="wrap"><SectionHeading eyebrow="Our process" title="From first visit to dry ceiling" sub="Five steps, the same every time." />
    <div ref={ref}>
      {/* Desktop horizontal timeline */}
      <div className="relative hidden lg:block"><div className="absolute left-[10%] right-[10%] top-7 h-0.5 bg-navy/10" /><motion.div style={{ scaleX: p, originX: 0 }} className="absolute left-[10%] right-[10%] top-7 h-0.5 bg-gradient-to-r from-aqua to-leaf" />
        <div className="relative grid grid-cols-5 gap-6">{steps.map(([Icon, t, d], n) => <Reveal key={t} delay={n * 0.08} className="text-center"><span className="relative mx-auto grid h-14 w-14 place-items-center rounded-full border-4 border-mist bg-navy text-white shadow-lg"><Icon size={22} /></span><p className="mt-5 font-head text-sm font-bold text-ocean">0{n + 1}</p><h3 className="font-head text-xl font-bold text-navy">{t}</h3><p className="mx-auto mt-2 max-w-[220px] text-[15px] text-navy/65">{d}</p></Reveal>)}</div></div>
      {/* Mobile vertical timeline */}
      <div className="relative pl-14 lg:hidden"><div className="absolute bottom-2 left-[27px] top-2 w-0.5 bg-navy/10" /><motion.div style={{ scaleY: p, originY: 0 }} className="absolute bottom-2 left-[27px] top-2 w-0.5 bg-gradient-to-b from-aqua to-leaf" />
        {steps.map(([Icon, t, d], n) => <Reveal key={t} className="relative pb-9 last:pb-0"><span className="absolute -left-14 grid h-14 w-14 place-items-center rounded-full border-4 border-mist bg-navy text-white"><Icon size={20} /></span><p className="font-head text-xs font-bold text-ocean">STEP 0{n + 1}</p><h3 className="font-head text-xl font-bold text-navy">{t}</h3><p className="mt-1 text-navy/65">{d}</p></Reveal>)}</div></div></div></section>);
}

/* ───────────── 07 BEFORE / AFTER ───────────── */
export function BeforeAfter() {
  const [p, setP] = useState(50); const [lb, setLb] = useState<number | null>(null);
  const strip = projects.slice(0, 8); const items = strip.map(s => ({ imageKey: s.imageKey, title: s.title }));
  return (<section className="sec bg-white"><div className="wrap">
    <div className="mb-10 grid items-end gap-6 sm:mb-14 lg:grid-cols-2"><div><p className="eyebrow">Before &amp; after</p><h2 className="h2 text-navy">See the <span className="grad-text-blue">difference</span></h2></div><p className="lead text-navy/65 lg:justify-self-end lg:max-w-md">Drag to compare. Sample slots until project photos are added.</p></div>
    <div className="relative mx-auto aspect-[4/3] overflow-hidden rounded-[2rem] bg-navy shadow-2xl shadow-navy/20 sm:aspect-[16/9]"><div className="absolute inset-0"><Visual k="after-1" fill /></div>
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - p}% 0 0)` }}><div className="h-full saturate-0 brightness-90"><Visual k="before-1" fill /></div></div>
      <span className="absolute left-4 top-4 rounded-lg bg-navy/80 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-white backdrop-blur">Before</span><span className="absolute right-4 top-4 rounded-lg bg-leaf px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-navy">After</span>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_20px_rgba(0,0,0,.4)]" style={{ left: `${p}%` }}><span className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-navy shadow-xl"><ChevronLeft size={16} /><ChevronRight size={16} /></span></div>
      <input aria-label="Before and after slider" type="range" min={0} max={100} value={p} onChange={e => setP(+e.target.value)} className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" /></div>
    <div className="no-scrollbar -mx-5 mt-6 flex snap-x gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0">{strip.map((s, n) => <button key={s.id} onClick={() => setLb(n)} aria-label={`Open ${s.title} ${n + 1}`} className="group relative h-40 w-56 shrink-0 snap-start overflow-hidden rounded-2xl sm:h-48 sm:w-64"><div className="h-full w-full transition duration-700 group-hover:scale-110"><Visual k={s.imageKey} fill /></div><span className="absolute inset-0 bg-navy/0 transition group-hover:bg-navy/30" /><span className="absolute bottom-2 left-2 rounded-md bg-navy/80 px-2 py-0.5 text-[11px] text-white">{s.category}</span></button>)}
      <Link href="/projects/" className="grid h-40 w-56 shrink-0 snap-start place-items-center rounded-2xl bg-navy text-center text-white sm:h-48 sm:w-64"><span className="font-head font-semibold">View all projects<ArrowRight className="mx-auto mt-2" /></span></Link></div>
    <Lightbox items={items} index={lb} setIndex={setLb} /></div></section>);
}

/* ───────────── 08 STATS ───────────── */
function Counter({ to }: { to: number }) {
  const r = useRef(null); const inView = useInView(r, { once: true }); const [v, setV] = useState(0);
  useEffect(() => { if (!inView) return; let n = 0; const id = setInterval(() => { n += Math.ceil(to / 40); if (n >= to) { n = to; clearInterval(id); } setV(n); }, 30); return () => clearInterval(id); }, [inView, to]);
  return <span ref={r}>{v}+</span>;
}
export function Stats() {
  return (<section className="mesh grain relative overflow-hidden py-16 text-white sm:py-20"><div className="wrap relative"><div className="grid grid-cols-2 gap-y-10 lg:grid-cols-4 lg:divide-x lg:divide-white/10">{company.stats.map(s => <div key={s.label} className="px-4 text-center lg:px-8"><b className="grad-text font-head text-5xl font-extrabold sm:text-6xl"><Counter to={s.value} /></b><p className="mt-2 text-sm text-white/65 sm:text-base">{s.label}</p></div>)}</div>
    <p className="relative mt-10 text-center text-xs text-white/50">Placeholder figures — to be confirmed by the client.</p></div></section>);
}

/* ───────────── 09 TESTIMONIALS ───────────── */
export function Testimonials() {
  const [i, setI] = useState(0); const [hold, setHold] = useState(false); const n = testimonials.length; const reduce = useReducedMotion();
  useEffect(() => { if (hold || reduce) return; const id = setInterval(() => setI(x => (x + 1) % n), 6000); return () => clearInterval(id); }, [hold, reduce, n]);
  const t = testimonials[i];
  return (<section className="sec bg-mist"><div className="wrap grid items-center gap-10 lg:grid-cols-12"><div className="lg:col-span-4"><p className="eyebrow">Testimonials</p><h2 className="h2 text-navy">What clients say</h2><p className="lead mt-4 text-navy/65">Sample reviews, to be replaced with real ones.</p>
    <div className="mt-8 flex items-center gap-3"><button aria-label="Previous review" onClick={() => setI((i - 1 + n) % n)} className="grid h-12 w-12 place-items-center rounded-full border border-navy/20 bg-white text-navy transition hover:bg-navy hover:text-white"><ChevronLeft /></button><button aria-label="Next review" onClick={() => setI((i + 1) % n)} className="grid h-12 w-12 place-items-center rounded-full border border-navy/20 bg-white text-navy transition hover:bg-navy hover:text-white"><ChevronRight /></button><span className="ml-2 font-head text-sm text-navy/60">{String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span></div></div>
    <div className="lg:col-span-8" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      <div className="relative overflow-hidden rounded-[2rem] bg-navy p-7 text-white sm:p-12"><Quote aria-hidden className="absolute right-6 top-6 h-16 w-16 text-aqua/15 sm:h-24 sm:w-24" />
        <AnimatePresence mode="wait"><motion.figure key={i} aria-live="polite" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.4 }} className="relative min-h-[200px]">
          <blockquote className="font-head text-xl font-medium leading-snug sm:text-3xl">{t.text}</blockquote>
          <figcaption className="mt-8 flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-full bg-ocean font-head font-bold">{t.name.slice(-1)}</span><span><b className="block">{t.name}</b><span className="text-sm text-white/60">{t.city}</span></span><span className="ml-auto rounded-md border border-amber/50 px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber">Sample</span></figcaption></motion.figure></AnimatePresence></div>
      <div className="mt-5 flex justify-center gap-2 lg:justify-start">{testimonials.map((_, k) => <button key={k} aria-label={`Review ${k + 1}`} onClick={() => setI(k)} className="grid h-6 place-items-center"><span className={`block h-2 rounded-full transition-all ${k === i ? 'w-8 bg-ocean' : 'w-2 bg-navy/20'}`} /></button>)}</div></div></div></section>);
}

/* ───────────── 10 AREAS ───────────── */
const pins: Record<string, [number, number]> = { Delhi: [150, 150], Noida: [215, 195], 'Greater Noida': [255, 240], Gurgaon: [110, 215], Ghaziabad: [215, 130], Faridabad: [175, 250], Meerut: [260, 60], Hapur: [300, 150] };
export function Areas() {
  const slug = (c: string) => c.toLowerCase().replace(/ /g, '-');
  return (<section className="sec bg-white"><div className="wrap grid items-center gap-12 lg:grid-cols-12">
    <div className="lg:col-span-6"><p className="eyebrow">Coverage</p><h2 className="h2 text-navy">Areas we <span className="grad-text-blue">serve</span></h2><p className="lead mt-4 max-w-lg text-navy/65">Eight cities across Delhi NCR and western Uttar Pradesh. Tap yours to see local conditions and services.</p>
      <div className="mt-8 flex flex-wrap gap-3">{company.cities.map(c => <Link key={c} href={`/areas/${slug(c)}/`} className="group inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-navy/15 bg-mist px-4 font-semibold text-navy transition hover:border-ocean hover:bg-ocean hover:text-white"><MapPin size={16} className="text-ocean group-hover:text-aqua" />{c}</Link>)}</div></div>
    <div className="lg:col-span-6"><div className="relative mx-auto aspect-[1/1] w-full max-w-[520px] overflow-hidden rounded-[2rem] bg-navy p-4 sm:aspect-[4/3] sm:max-w-none"><div aria-hidden className="mesh absolute inset-0 opacity-80" />
      <svg viewBox="0 0 340 300" className="relative h-full w-full" aria-hidden><defs><pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#fff" fillOpacity=".25" /></pattern></defs>
        <rect width="340" height="300" fill="url(#dots)" /><path d="M110 215 150 150 215 130 260 60M150 150 215 195 255 240M215 130 300 150M150 150 175 250" stroke="#22D3EE" strokeOpacity=".4" strokeDasharray="4 5" fill="none" />
        {Object.entries(pins).map(([c, [x, y]]) => <g key={c}><circle cx={x} cy={y} r="12" fill="#22D3EE" fillOpacity=".18" className="sheen" /><circle cx={x} cy={y} r={c === 'Delhi' ? 6 : 4.5} fill={c === 'Delhi' ? '#FF9F1C' : '#22D3EE'} /><text x={x + 9} y={y - 8} fontSize="11" fill="#fff" fontWeight="600">{c}</text></g>)}</svg></div></div></div></section>);
}

/* ───────────── 11 FAQ ───────────── */
export function FaqSection() {
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
  return (<section className="sec bg-mist"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-16"><div className="lg:col-span-4"><p className="eyebrow">FAQ</p><h2 className="h2 text-navy">Common questions</h2><p className="lead mt-4 text-navy/65">Still unsure? Call or WhatsApp us and we will explain in plain words.</p><div className="mt-6"><Button href={wa()} variant="outline" external><MessageCircle size={18} />Ask on WhatsApp</Button></div></div>
      <div className="lg:col-span-8"><Accordion items={faqs} /></div></div></section>);
}

/* ───────────── 12 FINAL CTA + MAP ───────────── */
export function CtaMap() {
  const tel = `tel:${company.phones[0].replace(/\s/g, '')}`;
  return (<section className="mesh grain relative overflow-hidden py-16 text-white sm:py-20 lg:py-28"><div aria-hidden className="sheen absolute -right-24 top-0 h-96 w-96 rounded-full bg-aqua/15 blur-3xl" />
    <div className="wrap relative grid items-center gap-10 lg:grid-cols-12 lg:gap-14"><div className="lg:col-span-6"><p className="eyebrow eyebrow-dark">Free inspection</p><h2 className="h2">Ready to Make Your Property <span className="grad-text">Leak-Free?</span></h2><p className="lead mt-5 max-w-xl text-white/75">Visit our Delhi branch or call us. We reply fast on WhatsApp.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"><Button href={call}>Call for Free Inspection <ArrowRight size={18} /></Button><Button href={wa()} variant="wa" external><MessageCircle size={18} />WhatsApp</Button></div>
      <div className="mt-8 grid gap-3 text-[15px] text-white/80"><a href={tel} className="flex items-center gap-3 hover:text-aqua"><Phone size={18} className="text-aqua" />{company.phones.join('  ·  ')}</a><p className="flex items-start gap-3"><MapPin size={18} className="mt-0.5 shrink-0 text-aqua" />{company.delhi}</p></div></div>
      <div className="lg:col-span-6"><div className="overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl shadow-black/40"><iframe title="OMR Water Proofing on Google Maps" loading="lazy" className="block h-72 w-full border-0 sm:h-96" src="https://www.google.com/maps?q=Totti+Chowk+Sadar+Bazar+Delhi+110006&output=embed" /></div>
        <a href="https://www.google.com/maps/search/?api=1&query=OMR+Waterproofing+Sadar+Bazar+Delhi" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-[44px] items-center gap-2 font-semibold text-aqua"><MapPin size={18} />Get directions <ArrowUpRight size={16} /></a></div></div></section>);
}
