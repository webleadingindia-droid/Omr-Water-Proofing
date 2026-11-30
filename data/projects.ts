/** Gallery entries matched to the photos in data/images.ts (gallery-1..12). TODO: confirm with client — real titles/locations. */
export const projectCategories = ['All', 'Terrace', 'Tank & Pool', 'Walls & Grouting', 'Materials'] as const;
const cats = ['Terrace', 'Terrace', 'Terrace', 'Tank & Pool', 'Tank & Pool', 'Tank & Pool', 'Walls & Grouting', 'Walls & Grouting', 'Walls & Grouting', 'Walls & Grouting', 'Materials', 'Materials'];
export const projects = cats.map((category, n) => ({ id: n + 1, category, title: `${category} work`, imageKey: `gallery-${n + 1}` }));
