'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const CURATED_ITEMS = [
  { id: 1, text: 'Serene Focus', desc: 'Notice how the dopamine color bursts align with the visual weight of the imagery. This is the embodiment of fluid design—where rigid structures dissolve.', img: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=800' },
  { id: 2, text: 'Chaotic Waves', desc: 'Simulated static noise injected directly into the viewing cortex. Abrasive, unapologetic, and completely mesmerizing in its mathematical irregularity.', img: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=800' },
  { id: 3, text: 'Ink Evolution', desc: 'Liquid darkness consuming the void space. High contrast acid hues piercing through the gloom to demand absolute attention.', img: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800' },
];

export default function CurationPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const images = gsap.utils.toArray('.parallax-image') as HTMLElement[];

      images.forEach((img) => {
        gsap.to(img, {
          yPercent: 20,
          ease: 'none',
          scrollTrigger: {
            trigger: img.parentElement,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          }
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative min-h-screen w-full pt-32 pb-24 overflow-hidden bg-[var(--vortex-bg)]">

      {/* Heavy Glassmorphism background effect */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-[50vw] h-[50vw] bg-[var(--acid-magenta)] rounded-full filter blur-[120px] opacity-10 animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[60vw] h-[60vw] bg-[var(--acid-yellow)] rounded-full filter blur-[120px] opacity-10 animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <header className="mb-24 text-center max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: [0.645, 0.045, 0.355, 1] }}
            className="font-display font-bold text-5xl md:text-8xl text-[var(--vortex-text)] uppercase drop-shadow-md"
          >
            AI-Tailored <br />
            <span className="text-[var(--acid-magenta)] italic drop-shadow-[2px_2px_0_var(--acid-yellow)]">Curation.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="mt-6 text-[var(--vortex-text)]/70 font-sans text-lg md:text-xl max-w-2xl mx-auto"
          >
            Your preferences flow through the system. We map your aesthetic desires to organic artistic showcases.
          </motion.p>
        </header>

        <div className="flex flex-col gap-32">
          {CURATED_ITEMS.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 1, ease: [0.6, 0.04, 0.98, 0.335] }}
              className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 lg:gap-24`}
            >
              <div className="w-full md:w-1/2 relative aspect-square md:aspect-[4/3] overflow-hidden bg-black border border-[var(--glass-border)] group">
                {/* Image scaled up to allow parallax movement */}
                <Image
                  src={item.img}
                  alt={item.text}
                  fill
                  className="parallax-image object-cover scale-[1.3] -translate-y-[10%]"
                />

                {/* On-hover heavy glass filter */}
                <div className="absolute inset-0 bg-black/40 backdrop-blur-md opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition-opacity duration-500">
                  <span className="font-display font-bold uppercase tracking-widest text-2xl text-[var(--vortex-text)] drop-shadow-lg">View Artist</span>
                </div>
              </div>

              <div className="w-full md:w-1/2 flex flex-col justify-center">
                <h2 className="font-display font-bold uppercase text-4xl md:text-6xl text-[var(--vortex-text)] mb-6 drop-shadow-sm">
                  {item.text}
                </h2>
                <div className="h-[2px] w-24 bg-gradient-to-r from-[var(--acid-magenta)] to-[var(--acid-yellow)] mb-8" />
                <p className="font-sans text-[var(--vortex-text)]/70 text-lg leading-relaxed mix-blend-screen">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
