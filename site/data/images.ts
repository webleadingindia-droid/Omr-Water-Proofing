/** Single image map. Fill `src` (e.g. "/images/terrace.jpg") to replace the designed fallback. ratio = recommended aspect. */
export type Img = { src: string; alt: string; ratio: string };
const i = (alt: string, ratio = '16/10'): Img => ({ src: '', alt, ratio });
export const images: Record<string, Img> = {
  hero: i('Waterproofing team treating a terrace', '4/3'), terrace: i('Terrace waterproofing in Delhi NCR'),
  basement: i('Basement waterproofing treatment'), bathroom: i('Bathroom waterproofing'), tank: i('Water tank waterproofing'),
  pool: i('Swimming pool waterproofing'), wall: i('Wall damp-proofing'), industrial: i('Industrial shed roof waterproofing'),
  epoxy: i('Epoxy flooring'), injection: i('Injection grouting on a leaking joint'), membrane: i('APP membrane being torched on roof'),
  team: i('OMR Water Proofing team', '3/2'), 'before-1': i('Leaking roof before treatment'), 'after-1': i('Same roof after waterproofing'),
  ...Object.fromEntries(Array.from({ length: 12 }, (_, n) => [`gallery-${n + 1}`, i(`Completed waterproofing project ${n + 1}`, '1/1')])),
};
for (const c of ['delhi', 'noida', 'greater-noida', 'gurgaon', 'ghaziabad', 'faridabad', 'meerut', 'hapur']) images[`city-${c}`] = { src: '', alt: `Waterproofing services in ${c.replace('-', ' ')}`, ratio: '21/9' };
for (const b of ['blog-1', 'blog-2', 'blog-3']) images[b] = { src: '', alt: 'Blog cover', ratio: '16/9' };
images['about-hero'] = { src: '', alt: 'OMR Water Proofing at work', ratio: '4/3' };
images['cta-band'] = { src: '', alt: 'Waterproofed roof', ratio: '21/9' };

/** Phase 5: client photos wired in. setImg keeps alt text, sets src + real aspect ratio. */
function setImg(k: string, src: string, ratio: string) { images[k] = { ...(images[k] ?? { alt: k.replace('-', ' '), ratio }), src, ratio }; }
images.garden = { src: '', alt: 'Landscaped garden and podium', ratio: '16/10' };
images.newbuild = { src: '', alt: 'Residential development under construction', ratio: '16/10' };
setImg('hero', '/images/hero.jpg', '817/376');
setImg('team', '/images/team.jpg', '570/321');
setImg('terrace', '/images/terrace.jpg', '1080/810');
setImg('membrane', '/images/membrane.jpg', '612/433');
setImg('wall', '/images/wall.jpg', '570/321');
setImg('basement', '/images/basement.jpg', '320/220');
setImg('bathroom', '/images/bathroom.jpg', '1024/1536');
setImg('tank', '/images/tank.jpg', '1600/1104');
setImg('pool', '/images/pool.jpg', '1080/800');
setImg('industrial', '/images/industrial.jpg', '1280/685');
setImg('epoxy', '/images/epoxy.jpg', '1280/720');
setImg('injection', '/images/injection.jpg', '739/415');
setImg('before-1', '/images/before-1.jpg', '960/720');
setImg('after-1', '/images/after-1.jpg', '1080/609');
setImg('gallery-1', '/images/gallery-1.jpg', '960/720');
setImg('gallery-2', '/images/gallery-2.jpg', '600/369');
setImg('gallery-3', '/images/gallery-3.jpg', '1080/499');
setImg('gallery-4', '/images/gallery-4.jpg', '320/220');
setImg('gallery-5', '/images/gallery-5.jpg', '1280/576');
setImg('gallery-6', '/images/gallery-6.jpg', '1280/960');
setImg('gallery-7', '/images/gallery-7.jpg', '400/400');
setImg('gallery-8', '/images/gallery-8.jpg', '1080/1075');
setImg('gallery-9', '/images/gallery-9.jpg', '1496/1496');
setImg('gallery-10', '/images/gallery-10.jpg', '600/400');
setImg('gallery-11', '/images/gallery-11.jpg', '1080/819');
setImg('gallery-12', '/images/gallery-12.jpg', '1600/1200');
setImg('blog-1', '/images/blog-1.jpg', '960/720');
setImg('blog-2', '/images/blog-2.jpg', '1024/1536');
setImg('blog-3', '/images/blog-3.jpg', '600/369');
setImg('about-hero', '/images/about-hero.jpg', '570/321');
setImg('cta-band', '/images/cta-band.jpg', '1080/463');
setImg('garden', '/images/garden.jpg', '678/452');
setImg('newbuild', '/images/newbuild.jpg', '739/415');

/** One distinct photo per service page (reuses the client photos above, with accurate alt text). */
function svc(k: string, from: string, alt: string) { images[k] = { ...images[from], alt }; }
svc('svc-terrace', 'terrace', 'Worker applying coating over reinforcement mesh on a terrace');
svc('svc-roof-repair', 'before-1', 'Roof with ponding and damaged surface before leak repair');
svc('svc-basement', 'basement', 'Basement wall and floor with drainage layer');
svc('svc-bathroom', 'bathroom', 'Flexible waterproofing applied at a bathroom wall and floor junction');
svc('svc-kitchen', 'gallery-7', 'Sealant being applied at a joint in a wet area');
svc('svc-tank', 'tank', 'Water tank interior ready for coating');
svc('svc-wall', 'wall', 'Damp wall with peeling plaster and salt marks');
svc('svc-pool', 'pool', 'Workers waterproofing and tiling a swimming pool');
svc('svc-industrial', 'industrial', 'Large industrial roof');
svc('svc-newbuild', 'newbuild', 'Residential development under construction');
svc('svc-injection', 'injection', 'Grout injection on a leaking wall joint');
svc('svc-membrane', 'membrane', 'Bituminous membrane being torch-fused on a roof');
svc('svc-pu', 'after-1', 'Terrace finished with a teal protective coating');
svc('svc-epoxy', 'epoxy', 'Seamless epoxy floor finish');
svc('svc-joint', 'gallery-10', 'Sealant applied along a slab joint');
svc('svc-coolroof', 'gallery-2', 'Roller applying a light reflective coating on a roof');
svc('svc-liftpit', 'gallery-9', 'Worker applying a waterproof coating on a below-grade wall');
svc('svc-garden', 'garden', 'Landscaped garden and podium deck');
