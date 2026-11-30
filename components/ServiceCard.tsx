import Link from 'next/link';
import Visual from './Visual';
import { ArrowUpRight } from 'lucide-react';
import type { Service } from '@/data/services';
export default function ServiceCard({ s }: { s: Service }) {
  return (<Link href={`/services/${s.slug}/`} className="card-arch card-arch-hover group block overflow-hidden">
    <div className="relative aspect-[16/10] overflow-hidden"><div className="h-full w-full transition duration-700 group-hover:scale-105"><Visual k={s.imageKey} fill /></div><div className="absolute inset-0 bg-gradient-to-t from-navy/40 to-transparent" /></div>
    <div className="flex items-start justify-between gap-4 p-5"><div><h3 className="font-head text-lg font-bold text-navy">{s.title}</h3><p className="mt-1 text-[15px] text-navy/65">{s.short}</p></div><span className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ocean/10 text-ocean transition group-hover:rotate-45 group-hover:bg-ocean group-hover:text-white"><ArrowUpRight size={16} /></span></div></Link>);
}
