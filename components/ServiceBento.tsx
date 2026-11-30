import Link from 'next/link';
import Visual from './Visual';
import { ArrowChip } from './ui';
import { services } from '@/data/services';
/** Editorial service showcase: one featured card, medium cards, small cards. Every service stays linked. */
const category: Record<string, string> = {
  'terrace-roof-waterproofing': 'Roofs', 'roof-leakage-repair': 'Roofs', 'roof-heat-proofing-cool-roof': 'Roofs', 'garden-podium-waterproofing': 'Roofs',
  'basement-waterproofing': 'Below grade', 'lift-pit-sump-waterproofing': 'Below grade', 'water-tank-waterproofing': 'Water storage', 'swimming-pool-waterproofing': 'Water storage',
  'bathroom-toilet-waterproofing': 'Wet areas', 'kitchen-waterproofing': 'Wet areas', 'wall-damp-proofing': 'Walls', 'expansion-joint-sealing': 'Joints & cracks', 'injection-grouting': 'Joints & cracks',
  'epoxy-flooring-crack-repair': 'Floors', 'industrial-warehouse-shed-waterproofing': 'Industrial', 'new-construction-waterproofing': 'New build', 'app-bituminous-membrane': 'Systems', 'pu-coating': 'Systems',
};
const promote = new Set(['swimming-pool-waterproofing', 'injection-grouting']); // keeps the grid packed to full rows on desktop
export default function ServiceBento() {
  return (<div className="grid auto-rows-[260px] gap-4 sm:grid-cols-2 sm:auto-rows-[240px] lg:grid-cols-4 lg:auto-rows-[230px] lg:gap-5 [grid-auto-flow:dense]">
    {services.map(s => {
      const size = promote.has(s.slug) && s.size === 'sm' ? 'md' : s.size;
      const span = size === 'lg' ? 'sm:col-span-2 lg:row-span-2 row-span-2' : size === 'md' ? 'sm:col-span-2' : '';
      const big = size === 'lg';
      return (<Link key={s.slug} href={`/services/${s.slug}/`} className={`group relative isolate overflow-hidden rounded-[1.75rem] bg-navy shadow-[0_20px_40px_-24px_rgba(6,23,47,.6)] ${span}`}>
        <div className="absolute inset-0 transition duration-[900ms] ease-out group-hover:scale-[1.06]"><Visual k={s.imageKey} fill /></div>
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/45 to-navy/5 transition-opacity duration-500 group-hover:from-navy/95" />
        <div className="absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-white/10 transition group-hover:ring-aqua/50" />
        <span className="absolute left-5 top-5 rounded-lg bg-navy/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-[.14em] text-aqua backdrop-blur">{category[s.slug] ?? 'Service'}</span>
        <ArrowChip className="absolute right-5 top-5" />
        <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
          <h3 className={`font-head font-bold leading-tight ${big ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>{s.title}</h3>
          <p className={`mt-1.5 text-white/75 ${big ? 'max-w-md text-base' : 'text-sm'}`}>{s.short}</p></div></Link>);
    })}</div>);
}
