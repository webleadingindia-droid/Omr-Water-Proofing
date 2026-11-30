import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { navy: '#06172F', ocean: '#0B5ED7', aqua: '#22D3EE', leaf: '#7BC043', amber: '#FF9F1C', mist: '#F6FAFF' },
    fontFamily: { head: ['var(--font-sora)', 'system-ui', 'sans-serif'], body: ['var(--font-inter)', 'system-ui', 'sans-serif'] },
    keyframes: { rise: { '0%': { transform: 'translateY(0)', opacity: '0' }, '20%': { opacity: '.8' }, '100%': { transform: 'translateY(-110vh)', opacity: '0' } },
      drift: { '0%,100%': { transform: 'translateX(0)' }, '50%': { transform: 'translateX(-40px)' } },
      marquee: { to: { transform: 'translateX(-50%)' } },
      float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } } },
    animation: { rise: 'rise 9s linear infinite', drift: 'drift 8s ease-in-out infinite', marquee: 'marquee 38s linear infinite', float: 'float 7s ease-in-out infinite' } } },
  plugins: [],
};
export default config;
