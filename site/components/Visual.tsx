import { images } from '@/data/images';
import { Droplets, Home, Waves } from 'lucide-react';
/** Renders the real image if images[k].src is set, else a designed fallback.
 *  fill = stretch to the parent box (parent controls the aspect ratio); pos = object-position for crops. */
export default function Visual({ k, className = '', fill = false, pos = 'center' }: { k: string; className?: string; fill?: boolean; pos?: string }) {
  const img = images[k] ?? { src: '', alt: '', ratio: '16/10' };
  const style = fill ? { objectPosition: pos } : { aspectRatio: img.ratio, objectPosition: pos };
  if (img.src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={img.src} alt={img.alt} loading="lazy" decoding="async" style={style} className={`h-full w-full object-cover ${className}`} />;
  }
  return (
    <div role="img" aria-label={img.alt} style={fill ? undefined : { aspectRatio: img.ratio }} className={`relative h-full w-full overflow-hidden mesh ${className}`}>
      <svg className="absolute inset-x-0 bottom-0 w-[200%] animate-drift opacity-40" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden>
        <path d="M0 60 Q150 0 300 60 T600 60 T900 60 T1200 60 V120 H0Z" fill="#22D3EE" /></svg>
      <svg className="absolute inset-x-0 bottom-0 w-[200%] animate-drift opacity-30 [animation-delay:-3s]" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden>
        <path d="M0 80 Q150 30 300 80 T600 80 T900 80 T1200 80 V120 H0Z" fill="#7BC043" /></svg>
      <div className="absolute inset-0 grid place-items-center text-white/80">
        {k.includes('pool') ? <Waves size={40} /> : k.includes('tank') ? <Droplets size={40} /> : <Home size={40} />}
      </div>
    </div>
  );
}
