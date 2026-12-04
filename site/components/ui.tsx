'use client';
import { ReactNode, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import Visual from './Visual';

/** Button: amber = primary CTA, wa = WhatsApp (green), ghost = on dark, outline = on light. */
export function Button({ href, children, variant = 'primary', external, className = '' }: { href: string; children: ReactNode; variant?: 'primary' | 'ghost' | 'wa' | 'outline'; external?: boolean; className?: string }) {
  const cls = {
    primary: 'bg-amber text-navy shadow-[0_10px_30px_-10px_rgba(255,159,28,.7)] hover:brightness-105',
    ghost: 'border border-white/25 bg-white/5 text-white hover:bg-white/15',
    wa: 'bg-leaf text-navy shadow-[0_10px_30px_-12px_rgba(123,192,67,.7)] hover:brightness-105',
    outline: 'border border-navy/20 bg-white text-navy hover:border-ocean hover:text-ocean',
  }[variant];
  const common = { className: `inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-6 py-3 text-[15px] font-semibold transition duration-200 active:scale-[.97] ${cls} ${className}` };
  return external ? <a href={href} target="_blank" rel="noopener noreferrer" {...common}>{children}</a> : <Link href={href} {...common}>{children}</Link>;
}
/** Scroll reveal; reduced motion is respected through MotionConfig in app/template.tsx. */
export function Reveal({ children, delay = 0, className = '', y = 24 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  return <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}
export function SectionHeading({ title, sub, dark, eyebrow, center = true }: { title: ReactNode; sub?: string; dark?: boolean; eyebrow?: string; center?: boolean }) {
  return (<div className={`mb-10 max-w-3xl sm:mb-14 ${center ? 'mx-auto text-center' : ''}`}>
    {eyebrow && <p className={`eyebrow ${dark ? 'eyebrow-dark' : ''}`}>{eyebrow}</p>}
    <h2 className={`h2 ${dark ? 'text-white' : 'text-navy'}`}>{title}</h2>
    {sub && <p className={`lead mt-4 ${dark ? 'text-white/70' : 'text-navy/65'}`}>{sub}</p>}</div>);
}
export function GlassCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`glass-light rounded-3xl p-6 ${className}`}>{children}</div>;
}
export function WaveDivider({ from, to }: { from: string; to: string }) {
  return (<svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="block h-10 w-full md:h-16" style={{ background: from }} aria-hidden><path d="M0 40 Q360 0 720 40 T1440 40 V80 H0Z" fill={to} /></svg>);
}
/** Animated water lines used at the foot of dark heroes. */
export function Waves({ className = '' }: { className?: string }) {
  return (<div aria-hidden className={`pointer-events-none absolute inset-x-0 bottom-0 h-20 overflow-hidden sm:h-28 ${className}`}>
    <svg className="wave-a absolute bottom-0 h-full w-[200%] opacity-[.14]" viewBox="0 0 2400 120" preserveAspectRatio="none"><path d="M0 60 Q150 10 300 60 T600 60 T900 60 T1200 60 T1500 60 T1800 60 T2100 60 T2400 60 V120 H0Z" fill="#22D3EE" /></svg>
    <svg className="wave-b absolute bottom-0 h-3/4 w-[200%] opacity-[.1]" viewBox="0 0 2400 120" preserveAspectRatio="none"><path d="M0 70 Q200 20 400 70 T800 70 T1200 70 T1600 70 T2000 70 T2400 70 V120 H0Z" fill="#7BC043" /></svg></div>);
}
/** Inner-page hero. Keeps h1 + breadcrumb; optional right-hand image. */
export function PageHero({ crumbs, eyebrow, title, sub, imageKey, children, aside, flip }: { crumbs?: { label: string; href?: string }[]; eyebrow?: string; title: ReactNode; sub?: ReactNode; imageKey?: string; children?: ReactNode; aside?: ReactNode; flip?: boolean }) {
  return (<section className="mesh grain relative overflow-hidden pb-20 pt-28 text-white sm:pt-36 lg:pb-28">
    <div aria-hidden className="absolute -right-40 top-10 h-96 w-96 rounded-full bg-aqua/10 blur-3xl" />
    <div className={`wrap relative grid items-center gap-10 ${imageKey || aside ? 'lg:grid-cols-12' : ''}`}>
      <div className={imageKey || aside ? `lg:col-span-7 ${flip ? 'lg:order-2' : ''}` : 'max-w-4xl'}>
        {crumbs && <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-white/60">{crumbs.map((c, n) => <span key={c.label} className="flex items-center gap-2">{n > 0 && <span aria-hidden>/</span>}{c.href ? <Link href={c.href} className="hover:text-aqua">{c.label}</Link> : <span className="text-white/90" aria-current="page">{c.label}</span>}</span>)}</nav>}
        {eyebrow && <p className="eyebrow eyebrow-dark">{eyebrow}</p>}
        <h1 className="h1">{title}</h1>
        {sub && <p className="lead mt-5 max-w-2xl text-white/75">{sub}</p>}
        {children && <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div>}
      </div>
      {imageKey && <div className={`lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}><div className="relative"><div className="overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl shadow-black/40"><div className="aspect-[4/3]"><Visual k={imageKey} fill /></div></div></div></div>}
      {aside && <div className="lg:col-span-5">{aside}</div>}
    </div><Waves /></section>);
}
export function ArrowChip({ className = '' }: { className?: string }) {
  return <span className={`grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition duration-300 group-hover:rotate-45 group-hover:bg-amber group-hover:text-navy ${className}`}><ArrowUpRight size={18} /></span>;
}
export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (<div className="divide-y divide-navy/10 border-y border-navy/10">
    {items.map((f, n) => { const on = open === n; return (<div key={f.q}>
      <button aria-expanded={on} onClick={() => setOpen(on ? null : n)} className="flex w-full items-start justify-between gap-6 py-5 text-left sm:py-6">
        <span className={`font-head text-lg font-semibold leading-snug transition-colors sm:text-xl ${on ? 'text-ocean' : 'text-navy'}`}>{f.q}</span>
        <span className={`mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full border transition ${on ? 'rotate-180 border-ocean bg-ocean text-white' : 'border-navy/20 text-navy'}`}><ChevronDown size={16} /></span></button>
      <AnimatePresence initial={false}>{on && <motion.div key="a" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: 'easeInOut' }} className="overflow-hidden"><p className="max-w-3xl pb-6 text-base leading-relaxed text-navy/70 sm:text-lg">{f.a}</p></motion.div>}</AnimatePresence></div>); })}</div>);
}
