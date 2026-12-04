import { Button, Waves } from '@/components/ui';
export default function NotFound() {
  return (<section className="mesh grain relative grid min-h-screen place-items-center overflow-hidden px-5 text-center text-white"><div className="relative"><p className="grad-text font-head text-[8rem] font-extrabold leading-none sm:text-[12rem]">404</p><p className="mx-auto mt-2 max-w-md text-lg text-white/75">This page has dried up. Try the home page or our services.</p><div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><Button href="/">Home</Button><Button href="/services/" variant="ghost">Services</Button></div></div><Waves /></section>);
}
