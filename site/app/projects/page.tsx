import type { Metadata } from 'next';
import Gallery from '@/components/Gallery';
import { PageHero } from '@/components/ui';
export const metadata: Metadata = { title: 'Waterproofing Projects & Gallery | OMR Water Proofing', description: 'Browse terrace, bathroom, basement, tank, pool and industrial waterproofing work.', alternates: { canonical: '/projects/' } };
export default function Page() {
  return (<><PageHero crumbs={[{ label: 'Home', href: '/' }, { label: 'Projects' }]} eyebrow="Portfolio" title={<>Our <span className="grad-text">work</span></>} sub="Filter by area and tap a photo to enlarge." />
    <section className="sec bg-mist"><div className="wrap"><Gallery /></div></section></>);
}
