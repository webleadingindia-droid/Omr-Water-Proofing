import { Droplets } from 'lucide-react';

/** Cross-section of a waterproofing system: exposed surface at the top, structure at the bottom. */
const tones = [
  'bg-aqua/30 text-navy',
  'bg-ocean text-white',
  'bg-leaf/70 text-navy',
  'bg-amber/70 text-navy',
];
export default function LayerStack({ layers }: { layers: [string, string][] }) {
  const last = layers.length - 1;
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
      {/* Diagram */}
      <div aria-hidden className="lg:col-span-5">
        <div className="rounded-[1.75rem] border border-navy/10 bg-white p-5 sm:p-7">
          <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[.16em] text-ocean">
            <Droplets size={14} /> Sun, rain and water
          </p>
          <div className="space-y-1.5">
            {layers.map(([name], i) => (
              <div
                key={name}
                className={`flex min-h-[52px] items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold ${i === last ? 'bg-navy text-white' : tones[i % tones.length]}`}
                style={{ marginInline: `${(last - i) * 0.4}rem` }}
              >
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white/25 text-xs font-bold">{i + 1}</span>
                {name}
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs font-semibold uppercase tracking-[.16em] text-navy/50">Building structure</p>
        </div>
      </div>
      {/* Explanation */}
      <ol className="space-y-3 lg:col-span-7">
        {layers.map(([name, note], i) => (
          <li key={name} className="flex gap-4 rounded-[1.25rem] border border-navy/10 bg-white p-5">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-ocean/10 font-head font-bold text-ocean">{i + 1}</span>
            <span>
              <b className="block font-head text-navy">{name}</b>
              <span className="mt-0.5 block text-[15px] leading-relaxed text-navy/65">{note}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
