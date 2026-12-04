'use client';
import { useEffect, useState } from 'react';
import { company } from '@/data/company';
import { services } from '@/data/services';
/** Client-side validation, then opens WhatsApp with a prefilled message. mailto link is the fallback. */
export default function QuoteForm({ defaultService = '' }: { defaultService?: string }) {
  const [err, setErr] = useState<Record<string, string>>({}); const [done, setDone] = useState(false); const [msg, setMsg] = useState(''); const [svc, setSvc] = useState(defaultService);
  // Pre-select service from ?service=slug (static export: read on the client)
  useEffect(() => { const slug = new URLSearchParams(window.location.search).get('service'); const m = services.find(x => x.slug === slug); if (m) setSvc(m.title); }, []);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>; const er: Record<string, string> = {};
    if (!f.name?.trim()) er.name = 'Enter your name.';
    if (!/^(\+91)?[6-9]\d{9}$/.test((f.phone || '').replace(/[\s-]/g, ''))) er.phone = 'Enter a valid 10-digit Indian mobile number.';
    if (!f.city) er.city = 'Select your city.'; if (!f.service) er.service = 'Select a service.';
    setErr(er); if (Object.keys(er).length) return;
    const text = `Hello OMR Water Proofing, I need a quote.\nName: ${f.name}\nPhone: ${f.phone}\nCity: ${f.city}\nService: ${f.service}${f.area ? `\nArea: ${f.area} sq.ft` : ''}${f.message ? `\nMessage: ${f.message}` : ''}`;
    setMsg(text); setDone(true); window.open(`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  };
  const field = 'w-full min-h-[48px] rounded-xl border border-navy/20 bg-white px-4 py-3 text-base text-navy transition focus:border-ocean focus:outline-none focus:ring-4 focus:ring-ocean/15';
  const L = ({ id, label, children }: { id: string; label: string; children: React.ReactNode }) => (<div><label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-navy">{label}</label>{children}{err[id] && <p role="alert" className="mt-1 text-sm text-red-700">{err[id]}</p>}</div>);
  return (<form onSubmit={submit} noValidate className="card-arch grid gap-5 p-6 sm:p-8 md:grid-cols-2">
    <L id="name" label="Name"><input id="name" name="name" autoComplete="name" className={field} /></L>
    <L id="phone" label="Phone"><input id="phone" name="phone" type="tel" autoComplete="tel" className={field} /></L>
    <L id="city" label="City"><select id="city" name="city" className={field} defaultValue=""><option value="" disabled>Select city</option>{company.cities.map(c => <option key={c}>{c}</option>)}<option>Other</option></select></L>
    <L id="service" label="Service"><select id="service" name="service" className={field} value={svc} onChange={e => setSvc(e.target.value)}><option value="" disabled>Select service</option>{services.map(s => <option key={s.slug} value={s.title}>{s.title}</option>)}</select></L>
    <L id="area" label="Area in sq.ft (optional)"><input id="area" name="area" inputMode="numeric" className={field} /></L>
    <div className="md:col-span-2"><L id="message" label="Message (optional)"><textarea id="message" name="message" rows={3} className={field} /></L></div>
    <button className="min-h-[52px] rounded-xl bg-amber px-6 py-3 font-bold text-navy shadow-[0_10px_30px_-10px_rgba(255,159,28,.7)] transition hover:brightness-105 active:scale-[.98] md:col-span-2">Send on WhatsApp</button>
    {done && <div role="status" className="rounded-xl bg-leaf/20 p-4 text-navy md:col-span-2">Opening WhatsApp with your details. If it did not open, <a className="font-semibold underline" href={`mailto:${company.email}?subject=Quote request&body=${encodeURIComponent(msg)}`}>email us instead</a>.</div>}
  </form>);
}
