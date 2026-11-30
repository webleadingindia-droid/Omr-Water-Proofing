'use client';
import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import Visual from './Visual';
import { images } from '@/data/images';
export type LightboxItem = { imageKey: string; title: string };
/** Keyboard-accessible lightbox (Esc, arrows). index = null means closed. */
export default function Lightbox({ items, index, setIndex }: { items: LightboxItem[]; index: number | null; setIndex: (n: number | null) => void }) {
  const n = items.length;
  useEffect(() => {
    if (index === null) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setIndex(null); if (e.key === 'ArrowRight') setIndex((index + 1) % n); if (e.key === 'ArrowLeft') setIndex((index - 1 + n) % n); };
    window.addEventListener('keydown', k); const prev = document.body.style.overflow; document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = prev; };
  }, [index, n, setIndex]);
  const cur = index !== null ? items[index] : null; if (!cur || index === null) return null;
  return (<div role="dialog" aria-modal="true" aria-label={cur.title} className="fixed inset-0 z-[70] grid place-items-center bg-navy/95 p-4" onClick={() => setIndex(null)}>
    <button aria-label="Close" className="absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"><X size={24} /></button>
    <button aria-label="Previous" onClick={e => { e.stopPropagation(); setIndex((index - 1 + n) % n); }} className="absolute left-2 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-6"><ChevronLeft size={28} /></button>
    <div onClick={e => e.stopPropagation()} className="w-full max-w-4xl overflow-hidden rounded-3xl bg-white"><div className="max-h-[70vh] overflow-hidden"><Visual k={cur.imageKey} className="!max-h-[70vh]" /></div><p className="p-4 text-sm text-navy sm:text-base">{cur.title}. {images[cur.imageKey]?.alt}</p></div>
    <button aria-label="Next" onClick={e => { e.stopPropagation(); setIndex((index + 1) % n); }} className="absolute right-2 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-6"><ChevronRight size={28} /></button></div>);
}
