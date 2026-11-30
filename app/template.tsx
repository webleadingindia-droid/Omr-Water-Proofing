'use client';
import { motion, MotionConfig } from 'framer-motion';
/** Page entrance transition. Only a small slide (no opacity) so content is never hidden without JS. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user"><motion.div initial={{ y: 10 }} animate={{ y: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div></MotionConfig>;
}
