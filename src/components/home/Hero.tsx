'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const panelsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=150%",
          pin: true,
          scrub: 1, // smooth scrubbing
        }
      });

      // Text kinetic morph
      tl.to(textRef.current, {
        opacity: 0.1,
        y: -100,
        scale: 1.2,
        fontVariationSettings: '"wght" 800',
        skewX: 15, // Vaporwave distortion
        filter: "blur(10px)",
        duration: 1,
        ease: 'power2.inOut'
      }, 0);

      // Glass panels emerge frostily
      const panels = gsap.utils.toArray('.hero-panel');
      tl.fromTo(panels,
        {
          scale: 0.5,
          filter: "blur(20px)",
          opacity: 0,
          y: 200
        },
        {
          scale: 1,
          filter: "blur(0px)",
          opacity: 1,
          y: 0,
          stagger: 0.2,
          duration: 1.5,
          ease: 'power3.out'
        }, 0.2);

      // Chaotic overlap rotation
      tl.to(panels, {
        rotation: "random(-6, 6)",
        x: "random(-20, 20)",
        duration: 1,
        ease: "none"
      }, 1);

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden flex flex-col items-center justify-center bg-[var(--vortex-bg)]">

      {/* Extreme Minimalist Empty Space initially */}

      {/* Deep Parallax Background Acid Blob */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.3 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute top-[40%] left-[50%] -translate-x-[50%] -translate-y-[50%] w-[40vw] h-[40vw] min-w-[300px] min-h-[300px] rounded-full blur-[120px] pointer-events-none skeuomorphic-noise"
        style={{ background: 'var(--acid-yellow)' }}
      />

      <div className="relative z-10 text-center px-4 max-w-7xl mx-auto flex flex-col items-center justify-center h-full w-full">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1, delayChildren: 0.2 }
            }
          }}
          className="text-mask-wrapper"
        >
          <h1
            ref={textRef}
            className="font-display flex flex-col items-center text-5xl md:text-[8vw] leading-none tracking-tighter text-[var(--vortex-text)] text-kinetic uppercase drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]"
            style={{ fontVariationSettings: '"wght" 600' }}
          >
            <span className="flex overflow-hidden pb-4">
              {['D', 'i', 'v', 'e', '\u00A0', 'i', 'n', 't', 'o'].map((char, i) => (
                <motion.span
                  key={i}
                  variants={{
                    hidden: { y: "150%", rotateZ: 10, opacity: 0 },
                    visible: { y: "0%", rotateZ: 0, opacity: 1, transition: { duration: 0.8, ease: [0.645, 0.045, 0.355, 1] } }
                  }}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              ))}
            </span>
            <span className="flex overflow-hidden">
              <motion.span
                variants={{
                  hidden: { y: "150%", rotateZ: 10, opacity: 0 },
                  visible: { y: "0%", rotateZ: 0, opacity: 1, transition: { duration: 0.8, ease: [0.645, 0.045, 0.355, 1] } }
                }}
                className="text-[var(--acid-magenta)] italic pr-4 skew-x-[-10deg] inline-block filter drop-shadow-[4px_4px_0_var(--acid-yellow)]"
              >
                Chaos
              </motion.span>
              {['V', 'o', 'r', 't', 'e', 'x', '.'].map((char, i) => (
                <motion.span
                  key={i}
                  variants={{
                    hidden: { y: "150%", rotateZ: 10, opacity: 0 },
                    visible: { y: "0%", rotateZ: 0, opacity: 1, transition: { duration: 0.8, ease: [0.645, 0.045, 0.355, 1] } }
                  }}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              ))}
            </span>
          </h1>
        </motion.div>

        {/* Emergent Panels on Scroll */}
        <div ref={panelsRef} className="absolute inset-0 z-0 flex items-center justify-center gap-4 pointer-events-none mt-32">
          <div className="hero-panel glass-panel w-64 h-80 rounded-xl border-[var(--acid-magenta)] border-opacity-30 flex items-end p-6 bg-gradient-to-t from-black/50 to-transparent">
            <span className="font-mono text-xs text-white">UNDERGROUND // 01</span>
          </div>
          <div className="hero-panel glass-panel w-72 h-96 rounded-xl border-[var(--acid-yellow)] border-opacity-30 mt-16 flex items-end p-6 bg-gradient-to-t from-black/50 to-transparent">
            <span className="font-mono text-xs text-white">POP-UP // 02</span>
          </div>
          <div className="hero-panel glass-panel w-64 h-80 rounded-xl border-[var(--glitch-red)] border-opacity-30 flex items-end p-6 bg-gradient-to-t from-black/50 to-transparent">
            <span className="font-mono text-xs text-white">FUSION // 03</span>
          </div>
        </div>

        {/* Interactive CTA */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          whileHover={{ scale: 1.05, filter: "hue-rotate(90deg)" }}
          whileTap={{ scale: 0.95 }}
          className="mt-16 sm:mt-24 px-8 py-4 glass-panel rounded-full font-sans font-bold tracking-widest uppercase text-xs flex items-center gap-3 group overflow-hidden border border-[var(--glass-border)] hover:border-[var(--acid-yellow)] transition-colors skeuomorphic-noise z-50 pointer-events-auto"
        >
          <span className="relative z-10">Start Scrubbing</span>
          <div className="w-2 h-2 rounded-full bg-[var(--glitch-red)] group-hover:scale-[30] transition-transform duration-500 ease-out origin-center" />
        </motion.button>
      </div>

    </section>
  );
}
