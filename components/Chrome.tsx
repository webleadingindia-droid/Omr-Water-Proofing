'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Menu, Phone, MessageCircle, FileText, X, MapPin, Mail, ChevronDown,
  ArrowRight, ShieldCheck, CheckCircle2, Droplets,
} from 'lucide-react';
import { company } from '@/data/company';
import { services } from '@/data/services';

// wa / tel yahin define + export hain, taaki purani files bhi `import { wa } from './Chrome'` se chal sakein
export const wa = (t = 'Hello OMR Water Proofing, I need a free inspection.') =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(t)}`;
export const tel = (p: string) => `tel:${p.replace(/\s/g, '')}`;

const links: [string, string][] = [
  ['Projects', '/projects/'],
  ['Areas', '/areas/'],
  ['About', '/about/'],
  ['Blog', '/blog/'],
  ['Contact', '/contact/'],
];
const isOn = (path: string | null, h: string) =>
  !!path && path.replace(/\/$/, '') === h.replace(/\/$/, '');
const cityHref = (c: string) => `/areas/${c.toLowerCase().replace(/\s+/g, '-')}/`;

// Pages jo band karne hain unka naam yahan daalo, jaise ['quote'].
// Abhi koi page band nahi hai, isliye quote, blog, contact sab khule hain.
const CLOSED_PAGES: readonly string[] = [];

const isClosed = (h: string) => CLOSED_PAGES.includes(h.replace(/\//g, ''));

type ClosableProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  'aria-current'?: 'page';
};

function Closable({ href, children, className = '', onClick, ...rest }: ClosableProps) {
  if (isClosed(href)) {
    return (
      <span
        aria-disabled="true"
        title="Coming soon"
        className={`${className} cursor-not-allowed select-none opacity-40`}
      >
        {children}
      </span>
    );
  }
  return (
    <Link href={href} className={className} onClick={onClick} {...rest}>
      {children}
    </Link>
  );
}

// ============ LOGO ============
export function Logo({ light }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5" aria-label="OMR Water Proofing">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={company.logo}
        alt="OMR Water Proofing"
        width={146}
        height={34}
        className="h-[34px] w-auto object-contain"
      />
    </span>
  );
}

// ============ NAVBAR ============
export function Navbar() {
  const [open, setOpen] = useState(false);
  const [sv, setSv] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);

  useEffect(() => {
    // Body scroll lock jab menu open ho
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [path]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'border-b border-white/10 bg-navy/95 shadow-lg shadow-black/20 backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <div className="wrap relative z-50 flex h-[72px] items-center justify-between">
        <Link href="/" aria-label="OMR Water Proofing home" onClick={() => setOpen(false)}>
          <Logo light />
        </Link>

        {/* Desktop Nav */}
        <nav
          className="hidden items-center gap-1 text-[15px] font-medium text-white lg:flex"
          aria-label="Main"
        >
          <div className="group relative">
            <Link href="/services/" className="relative block px-4 py-6 transition-colors hover:text-aqua">
              Services
            </Link>
            <div className="invisible absolute left-1/2 top-full w-[720px] -translate-x-1/2 translate-y-2 rounded-2xl border border-white/10 bg-navy/95 p-3 opacity-0 shadow-2xl backdrop-blur-xl transition duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              <div className="grid grid-cols-2 gap-x-2">
                {services.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}/`}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-white/80 transition hover:bg-white/10 hover:text-white"
                  >
                    <Droplets size={14} className="text-aqua/70" />
                    {s.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {links.map(([l, h]) => (
            <Closable
              key={h}
              href={h}
              aria-current={isOn(path, h) ? 'page' : undefined}
              className={`relative px-4 py-6 transition-colors hover:text-aqua ${
                isOn(path, h) ? 'text-aqua' : ''
              }`}
            >
              {l}
            </Closable>
          ))}

          <Closable
            href="/quote/"
            className="ml-3 rounded-xl bg-amber px-5 py-2.5 font-semibold text-navy shadow-lg shadow-amber/20 transition hover:brightness-105 active:scale-95"
          >
            Free Inspection
          </Closable>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="grid h-11 w-11 place-items-center rounded-xl border border-white/20 text-white transition-colors hover:bg-white/10 lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="m"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mesh absolute inset-x-0 top-[72px] z-40 h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain px-5 pb-32 pt-4 text-white lg:hidden"
          >
            <ul className="divide-y divide-white/10 font-head text-xl font-semibold">
              <li>
                <button
                  onClick={() => setSv(!sv)}
                  aria-expanded={sv}
                  className="flex w-full items-center justify-between py-4"
                >
                  Services
                  <ChevronDown className={`transition ${sv ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence initial={false}>
                  {sv && (
                    <motion.ul
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      className="overflow-hidden"
                    >
                      <li>
                        <Link
                          href="/services/"
                          className="block py-2 text-base font-medium text-aqua"
                          onClick={() => setOpen(false)}
                        >
                          All services →
                        </Link>
                      </li>
                      {services.map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={`/services/${s.slug}/`}
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-2 py-2.5 text-base font-normal text-white/80"
                          >
                            <Droplets size={14} className="text-aqua/70" />
                            {s.title}
                          </Link>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </li>
              {links.map(([l, h]) => (
                <li key={h}>
                  <Closable
                    href={h}
                    className="flex items-center justify-between py-4"
                    onClick={() => setOpen(false)}
                  >
                    {l}
                    <ArrowRight size={18} className="text-white/40" />
                  </Closable>
                </li>
              ))}
            </ul>

            <div className="mb-10 mt-8 space-y-3">
              <Closable
                href="/quote/"
                onClick={() => setOpen(false)}
                className="flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-amber px-6 text-base font-bold text-navy shadow-lg shadow-amber/20"
              >
                <FileText size={18} /> Get Free Quote
              </Closable>
              <a
                href={tel(company.phones[0])}
                className="flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-white/20 text-base font-semibold transition hover:bg-white/5"
              >
                <Phone size={18} />
                {company.phones[0]}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ============ STICKY ACTION BAR ============
export function StickyActionBar() {
  const b =
    'flex min-h-[52px] flex-1 flex-col items-center justify-center gap-0.5 rounded-xl text-xs font-semibold active:scale-95 transition';
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-white/10 bg-navy/95 p-2 pb-[max(.5rem,env(safe-area-inset-bottom))] backdrop-blur-xl lg:hidden">
        <a href={tel(company.phones[0])} className={`${b} bg-white/10 text-white hover:bg-white/20`}>
          <Phone size={18} />
          Call Now
        </a>
        <a href={wa()} className={`${b} bg-leaf text-navy hover:brightness-110`}>
          <MessageCircle size={18} />
          WhatsApp
        </a>
        <Closable href="/quote/" className={`${b} bg-amber text-navy hover:brightness-110`}>
          <FileText size={18} />
          Free Quote
        </Closable>
      </div>

      {/* Desktop Floating WhatsApp */}
      <a
        href={wa()}
        aria-label="WhatsApp us"
        className="fixed bottom-6 right-6 z-40 hidden rounded-full bg-leaf p-4 text-navy shadow-xl shadow-leaf/20 transition hover:scale-105 lg:block"
      >
        <MessageCircle />
      </a>
    </>
  );
}

// ============ FOOTER ============
export function Footer() {
  const pages: [string, string][] = [
    ['Home', '/'],
    ['About us', '/about/'],
    ['Projects', '/projects/'],
    ['Areas we serve', '/areas/'],
    ['Blog', '/blog/'],
    ['Contact', '/contact/'],
    ['Free quote', '/quote/'],
    ['Privacy policy', '/privacy/'],
  ];

  return (
    <footer className="mesh grain relative overflow-hidden pb-28 pt-16 text-white/75 sm:pt-20 lg:pb-10">
      <div className="wrap relative">
        {/* Footer CTA Strip */}
        <div className="mb-14 flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-center">
          <p className="font-head text-2xl font-bold leading-tight text-white sm:text-4xl">
            {company.tagline}
          </p>
          <Closable
            href="/quote/"
            className="inline-flex min-h-[52px] items-center gap-2 rounded-xl bg-amber px-7 font-semibold text-navy shadow-lg shadow-amber/20 transition hover:scale-[1.02] hover:brightness-105"
          >
            Get Free Inspection <ArrowRight size={18} />
          </Closable>
        </div>

        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" aria-label="OMR Water Proofing home" className="inline-block">
              <Logo light />
            </Link>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/60">
              Inspection-first waterproofing for homes, offices, warehouses and
              industrial roofs across Delhi NCR and western Uttar Pradesh.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white">
              <ShieldCheck size={18} className="shrink-0 text-leaf" />
              {company.credentials[0]}
            </div>
            <ul className="mt-5 space-y-2 text-sm text-white/50">
              {company.credentials.slice(1).map((c) => (
                <li key={c} className="flex items-start gap-2">
                  <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-leaf/70" />
                  {c}
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-4">
            <h3 className="mb-4 font-head text-sm font-semibold uppercase tracking-widest text-white">
              Services
            </h3>
            <ul className="grid gap-x-6 gap-y-2 text-[15px]">
              {services.slice(0, 9).map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}/`}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-aqua"
                  >
                    <span className="h-1 w-1 rounded-full bg-leaf/60" />
                    {s.title}
                  </Link>
                </li>
              ))}
              <li className="col-span-2 mt-2">
                <Link
                  href="/services/"
                  className="font-semibold text-aqua transition-colors hover:text-white"
                >
                  All {services.length} services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Pages + Areas */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-4">
            <div>
              <h3 className="mb-4 font-head text-sm font-semibold uppercase tracking-widest text-white">
                Important pages
              </h3>
              <ul className="space-y-2 text-[15px]">
                {pages.map(([l, h]) => (
                  <li key={h}>
                    <Closable href={h} className="transition-colors hover:text-aqua">
                      {l}
                    </Closable>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-4 font-head text-sm font-semibold uppercase tracking-widest text-white">
                Areas
              </h3>
              <ul className="space-y-2 text-[15px]">
                {company.cities.map((c) => (
                  <li key={c}>
                    <Link href={cityHref(c)} className="transition-colors hover:text-aqua">
                      {c}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Contact Details Strip */}
        <div className="mt-12 grid gap-6 border-t border-white/10 pt-10 text-[15px] md:grid-cols-2 lg:grid-cols-4">
          <p className="flex gap-3">
            <MapPin size={18} className="mt-0.5 shrink-0 text-aqua" />
            <span>
              <b className="mb-1 block text-white">Delhi branch</b>
              {company.delhi}
            </span>
          </p>
          <p className="flex gap-3">
            <MapPin size={18} className="mt-0.5 shrink-0 text-aqua" />
            <span>
              <b className="mb-1 block text-white">Head office</b>
              {company.head}
            </span>
          </p>
          <div className="space-y-2">
            <b className="mb-1 block text-white">Call</b>
            {company.phones.map((p) => (
              <a
                key={p}
                href={tel(p)}
                className="flex items-center gap-2 py-1 transition-colors hover:text-aqua"
              >
                <Phone size={16} className="text-aqua" />
                {p}
              </a>
            ))}
          </div>
          <div>
            <b className="mb-1 block text-white">Email</b>
            <a
              href={`mailto:${company.email}`}
              className="flex items-start gap-2 break-all py-1 transition-colors hover:text-aqua"
            >
              <Mail size={16} className="mt-1 shrink-0 text-aqua" />
              {company.email}
            </a>
          </div>
        </div>

        {/* Copyright */}
        <p className="mt-12 text-center text-xs leading-relaxed text-white/40">
          © 2026 {company.name}. Materials such as Dr. Fixit, Sika and Fosroc are used under their own
          brands; we are not authorized dealers.
        </p>
      </div>
    </footer>
  );
}