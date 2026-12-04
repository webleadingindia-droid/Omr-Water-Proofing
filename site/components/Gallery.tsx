'use client';
import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import Visual from './Visual';
import Lightbox from './Lightbox';
import { projects, projectCategories } from '@/data/projects';
/** Category filter + editorial grid + keyboard-accessible lightbox. */
const pattern = ['lg:row-span-2', '', '', 'lg:col-span-2', '', 'lg:row-span-2', '', '', 'lg:col-span-2'];
export default function Gallery() {
  const [cat, setCat] = useState<string>('All'); const [open, setOpen] = useState<number | null>(null);
  const list = projects.filter(p => cat === 'All' || p.category === cat);
  return (<div>
    <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Project categories">{projectCategories.map(c => <button key={c} role="tab" aria-selected={cat === c} onClick={() => { setCat(c); setOpen(null); }} className={`min-h-[44px] rounded-xl px-5 text-sm font-semibold transition ${cat === c ? 'bg-navy text-white shadow-lg' : 'border border-navy/15 bg-white text-navy hover:border-ocean hover:text-ocean'}`}>{c}</button>)}</div>
    <div className="grid auto-rows-[240px] gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[220px] lg:gap-5 [grid-auto-flow:dense]">{list.map((p, n) => (<button key={p.id} onClick={() => setOpen(n)} aria-label={`Open ${p.title} ${p.id}`} className={`group relative overflow-hidden rounded-[1.5rem] text-left ${cat === 'All' ? pattern[n % pattern.length] : ''}`}>
      <div className="h-full w-full transition duration-700 group-hover:scale-105"><Visual k={p.imageKey} fill /></div>
      <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/10 to-transparent opacity-80 transition group-hover:opacity-100" />
      <span className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur transition group-hover:opacity-100"><Maximize2 size={16} /></span>
      <div className="absolute inset-x-0 bottom-0 p-4"><span className="text-[11px] font-semibold uppercase tracking-[.14em] text-aqua">{p.category}</span><p className="font-head text-base font-semibold text-white">{p.title}</p></div></button>))}</div>
    <Lightbox items={list} index={open} setIndex={setOpen} /></div>);
}
