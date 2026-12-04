import type { MetadataRoute } from 'next';
import { services } from '@/data/services';
import { areas } from '@/data/areas';
export const dynamic = 'force-static';
const site = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.example.com'; // TODO: set real domain
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', 'about', 'services', 'projects', 'areas', 'privacy', ...services.map(s => `services/${s.slug}`), ...areas.map(a => `areas/${a.slug}`)];
  return paths.map(p => ({ url: `${site}/${p ? p + '/' : ''}` }));
}
