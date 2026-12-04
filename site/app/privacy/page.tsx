import type { Metadata } from 'next';
import { company } from '@/data/company';
import { PageHero } from '@/components/ui';
export const metadata: Metadata = { title: 'Privacy Policy | OMR Water Proofing', alternates: { canonical: '/privacy/' } };
export default function Page() {
  return (<><PageHero crumbs={[{ label: 'Home', href: '/' }, { label: 'Privacy' }]} title="Privacy policy" />
    <section className="sec bg-mist"><div className="mx-auto max-w-3xl space-y-5 px-5 text-lg leading-relaxed text-navy/80 sm:px-8">
    <p>This site has no accounts and stores no data on a server. When you use the quote form, your details are placed in a WhatsApp message that you send yourself, or in an email you send from your own mail app.</p>
    <p>If an optional form service is enabled by the site owner, the details you submit are sent to that service so we can contact you.</p>
    <p>We use your details only to respond to your enquiry. Contact us at {company.email} to ask us to delete any details you have sent.</p>
    <p className="text-sm text-navy/60">Draft text. TODO: have the client or a lawyer review before launch.</p></div></section></>);
}
