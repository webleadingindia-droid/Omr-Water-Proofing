"use client"
import { MessageCircle } from 'lucide-react'; // Ya jo bhi icons use hue hain
import { Button, PageHero, Reveal } from '@/components/ui';
import ServiceBento from '@/components/ServiceBento';
import { wa } from '@/components/Chrome';
import { services } from '@/data/services';
import Link from 'next/link';

export default function ServicesClient() {
  return (
    <>
      <PageHero 
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Services' }]} 
        eyebrow="Services" 
        title={<>Waterproofing <span className="grad-text">services</span></>} 
        sub="Eighteen services, one inspection-first approach."
      >
        <Button href="/quote/">Get Free Quote</Button>
        <Button href={wa()} variant="wa" external>WhatsApp Us</Button>
      </PageHero>
      
      {/* Yahan aapka baaki ka services page ka code aayega jo aapne screenshot mein dikhaya hai */}
      <section className="sec bg-mist">
        <div className="wrap">
           <Reveal><ServiceBento /></Reveal>
           
           {/* Baaki ka content... */}
        </div>
      </section>
    </>
  );
}