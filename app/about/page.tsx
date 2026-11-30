"use client"
import type { Metadata } from 'next';
import { ShieldCheck, ClipboardCheck, MessageSquareText, Droplets, Award } from 'lucide-react';
import { company } from '@/data/company';
import Visual from '@/components/Visual';
import { Button, PageHero, Reveal } from '@/components/ui';
import { wa } from '@/components/Chrome';
export const metadata: Metadata = { title: 'About OMR Water Proofing | Delhi NCR Waterproofing Contractor', description: 'A Startup India recognised waterproofing company with a Delhi branch and head office in Hapur.', alternates: { canonical: '/about/' } };
export default function Page() {
  const values = [[ClipboardCheck, 'We inspect before we quote.'], [MessageSquareText, 'We explain the cause in plain words.'], [Droplets, 'We test the work before handover.']] as const;
  return (<><PageHero crumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]} eyebrow="About us" title={<>A waterproofing company built on <span className="grad-text">inspection first</span></>} sub={`${company.name} treats leaks across Delhi NCR. We find the cause, pick the system and test the result.`} imageKey="about-hero" />
    <section className="sec bg-white"><div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
      <Reveal className="lg:col-span-5"><div className="relative"><div className="aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-2xl shadow-navy/20"><Visual k="team" fill pos="40% center" /></div><div className="absolute -bottom-5 -right-2 rounded-2xl bg-navy p-5 text-white shadow-xl sm:-right-6"><Award className="mb-2 text-amber" /><b className="block font-head">Startup India</b><span className="text-xs text-white/60">Recognised by DPIIT</span></div></div></Reveal>
      <div className="lg:col-span-7"><p className="eyebrow">Our story</p><h2 className="h2 text-navy">Who we are</h2><p className="lead mt-5 text-navy/70">We were incorporated in 2025 and are recognised under Startup India by DPIIT, Government of India. Our Delhi branch is in Sadar Bazar and our head office is in Pilkhuwa, Hapur. We partner with Acro Paints and work with premium chemicals and membranes from brands such as Dr. Fixit, Sika and Fosroc.</p>
        <h3 className="mt-12 font-head text-2xl font-bold text-navy">What we promise</h3>
        <ul className="mt-5 grid gap-4 sm:grid-cols-3">{values.map(([I, t]) => <li key={t} className="rounded-[1.5rem] border border-navy/10 bg-mist p-5"><I className="mb-3 text-ocean" /><span className="font-semibold text-navy">{t}</span></li>)}</ul></div></div></section>
    <section className="sec bg-mist"><div className="wrap grid gap-10 lg:grid-cols-12"><div className="lg:col-span-5"><p className="eyebrow">Credentials</p><h2 className="h2 text-navy">Company details</h2></div>
      <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-7">{company.credentials.map(c => <li key={c} className="flex gap-3 rounded-[1.25rem] border border-navy/10 bg-white p-5 text-navy"><ShieldCheck className="shrink-0 text-leaf" />{c}</li>)}</ul></div></section>
    <section className="mesh grain relative overflow-hidden py-16 text-white sm:py-20"><div className="wrap relative text-center"><h2 className="h2 mx-auto max-w-3xl">Let us find the cause of your leak</h2><div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><Button href="/quote/">Book a free inspection</Button><Button href={wa()} variant="wa" external>WhatsApp Us</Button></div></div></section></>);
}
