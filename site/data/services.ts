export type Service = { slug: string; title: string; short: string; size: 'lg' | 'md' | 'sm'; imageKey: string; cat: string };
export const services: Service[] = [
  { slug: 'terrace-roof-waterproofing', title: 'Terrace & Roof', short: 'Full-roof systems that stop seepage through monsoon.', size: 'lg', imageKey: 'svc-terrace', cat: 'Roofs' },
  { slug: 'roof-leakage-repair', title: 'Roof Leakage Repair', short: 'Find the source, seal it, test it.', size: 'md', imageKey: 'svc-roof-repair', cat: 'Roofs' },
  { slug: 'basement-waterproofing', title: 'Basement', short: 'Positive and negative side protection.', size: 'md', imageKey: 'svc-basement', cat: 'Below grade' },
  { slug: 'bathroom-toilet-waterproofing', title: 'Bathroom & Toilet', short: 'Stop ceiling stains in the flat below.', size: 'sm', imageKey: 'svc-bathroom', cat: 'Wet areas' },
  { slug: 'kitchen-waterproofing', title: 'Kitchen', short: 'Sink and wet-area leak protection.', size: 'sm', imageKey: 'svc-kitchen', cat: 'Wet areas' },
  { slug: 'water-tank-waterproofing', title: 'Water Tank', short: 'Overhead and underground, potable-safe.', size: 'md', imageKey: 'svc-tank', cat: 'Water storage' },
  { slug: 'wall-damp-proofing', title: 'Wall Damp-Proofing', short: 'Cure rising and lateral dampness.', size: 'sm', imageKey: 'svc-wall', cat: 'Walls' },
  { slug: 'swimming-pool-waterproofing', title: 'Swimming Pool', short: 'Crystalline and membrane systems.', size: 'sm', imageKey: 'svc-pool', cat: 'Water storage' },
  { slug: 'industrial-warehouse-shed-waterproofing', title: 'Industrial / Warehouse / Shed', short: 'RCC, metal, cement-sheet and fibre roofs.', size: 'md', imageKey: 'svc-industrial', cat: 'Industrial' },
  { slug: 'new-construction-waterproofing', title: 'New Construction', short: 'Built-in protection from day one.', size: 'sm', imageKey: 'svc-newbuild', cat: 'New build' },
  { slug: 'injection-grouting', title: 'Injection Grouting', short: 'PU and epoxy grout for active leaks and cracks.', size: 'sm', imageKey: 'svc-injection', cat: 'Joints & cracks' },
  { slug: 'app-bituminous-membrane', title: 'APP & Bituminous Membrane', short: 'Torch-on sheets for long life.', size: 'sm', imageKey: 'svc-membrane', cat: 'Systems' },
  { slug: 'pu-coating', title: 'PU Coating', short: 'Flexible, UV-stable liquid membrane.', size: 'sm', imageKey: 'svc-pu', cat: 'Systems' },
  { slug: 'epoxy-flooring-crack-repair', title: 'Epoxy Flooring & Crack Repair', short: 'Seamless floors, sealed cracks.', size: 'sm', imageKey: 'svc-epoxy', cat: 'Floors' },
  { slug: 'expansion-joint-sealing', title: 'Expansion Joint Sealing', short: 'Movement-ready sealants.', size: 'sm', imageKey: 'svc-joint', cat: 'Joints & cracks' },
  { slug: 'roof-heat-proofing-cool-roof', title: 'Roof Heat-Proofing / Cool Roof', short: 'Reflective coatings that cool top floors.', size: 'md', imageKey: 'svc-coolroof', cat: 'Roofs' },
  { slug: 'lift-pit-sump-waterproofing', title: 'Lift Pit & Sump', short: 'Below-grade, high-pressure sealing.', size: 'sm', imageKey: 'svc-liftpit', cat: 'Below grade' },
  { slug: 'garden-podium-waterproofing', title: 'Garden / Podium', short: 'Root-resistant, load-bearing systems.', size: 'sm', imageKey: 'svc-garden', cat: 'Roofs' },
];

export const categories = ['All', ...Array.from(new Set(services.map(s => s.cat)))];
