'use client';

import EventsSection from '@/components/home/EventsSection';
import { motion } from 'framer-motion';

export default function PortfoliosPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9, filter: 'blur(10px)' },
    show: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', transition: { duration: 0.8 } }
  };

  return (
    <div className="pt-20 bg-[var(--vortex-bg)] min-h-screen">
      <div className="text-center max-w-3xl mx-auto px-6 mb-12 relative z-10 pt-24 text-mask-wrapper">
        <motion.h1
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.645, 0.045, 0.355, 1] }}
          className="font-display font-bold text-5xl md:text-8xl mb-6 text-[var(--vortex-text)] uppercase tracking-tighter drop-shadow-md"
        >
          System <span className="italic text-[var(--acid-magenta)] drop-shadow-[4px_4px_0_var(--acid-yellow)]">Archive</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="font-mono text-[var(--vortex-text)]/70 text-xs md:text-sm uppercase tracking-widest max-w-lg mx-auto"
        >
          [Accessing Historical Data...] Records of past destructions and underground symphonies.
        </motion.p>
      </div>

      {/* Reusing the chaotic GSAP component */}
      <EventsSection />

      {/* Secondary grid to show more items down the line */}
      <div className="container mx-auto px-6 md:px-12 py-24 border-t-4 border-dashed border-[var(--glass-border)]">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-8"
        >
          {/* Minimal placeholders for the archive */}
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{
                scale: 1.05,
                borderColor: 'var(--acid-yellow)',
                filter: 'brightness(1.5) contrast(1.2) hue-rotate(45deg)'
              }}
              className="aspect-square glass-panel rounded-none transition-all duration-500 cursor-pointer flex items-center justify-center p-8 text-center group border-2 border-[var(--vortex-text)]/20"
            >
              <span className="font-mono font-bold text-xl text-[var(--vortex-text)]/50 group-hover:text-[var(--vortex-text)] transition-colors">FILE // 0{i}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
