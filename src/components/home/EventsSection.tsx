'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

const MOCK_EVENTS = [
  { id: 1, title: 'Acid Bath Pop-up', loc: 'Warehouse 07', date: 'FRI 23:00', theme: 'var(--acid-magenta)' },
  { id: 2, title: 'Null Set Symphony', loc: 'Abandoned Hub', date: 'SAT 01:00', theme: 'var(--acid-yellow)' },
  { id: 3, title: 'Void Glitch', loc: 'Sector 4', date: 'SUN 22:30', theme: 'var(--glitch-red)' },
  { id: 4, title: 'Hyperreal Static', loc: 'Data Center B', date: 'SAT 03:00', theme: 'var(--acid-magenta)' },
];

export default function EventsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Title kinetic effect
      gsap.fromTo(titleRef.current,
        { opacity: 0, x: -50, filter: 'blur(10px)', skewX: -20 },
        {
          opacity: 1, x: 0, filter: 'blur(0px)', skewX: 0,
          duration: 1.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
          },
          ease: 'power3.out'
        }
      );

      // Cinematic Panel Reveals (Clip Path)
      const panels = gsap.utils.toArray('.event-panel') as HTMLElement[];

      panels.forEach((panel) => {
        gsap.fromTo(panel,
          { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
          {
            clipPath: 'inset(0% 0 0 0)',
            opacity: 1,
            duration: 1.5,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: panel,
              start: 'top 85%',
              // no scrub here, just a trigger
            }
          }
        );
      });

      // Chaotic Distorted Parallax (Continuous)
      const mainTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 30%',
          end: 'bottom bottom',
          scrub: 1,
        }
      });

      panels.forEach((item, i) => {
        // Ironic vortex morphing: each panel shifts wildly to create maximum asymmetry and overlap
        mainTl.to(item, {
          y: i % 2 === 0 ? '-10vw' : '15vw',
          x: i % 2 === 0 ? '5vw' : '-10vw',
          rotation: (i % 2 === 0 ? 1 : -1) * (Math.random() * 10 + 5), // 5 to 15 deg
          ease: 'none',
          filter: `drop-shadow(0 0 30px ${i % 2 === 0 ? 'var(--acid-yellow)' : 'var(--acid-magenta)'})`
        }, 0);
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[200vh] w-full pt-48 pb-32 bg-[var(--vortex-bg)] overflow-hidden"
    >
      {/* Background Acid Grids */}
      <div className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `linear-gradient(var(--glass-border) 1px, transparent 1px), linear-gradient(90deg, var(--glass-border) 1px, transparent 1px)`,
          backgroundSize: '4rem 4rem',
          transform: 'perspective(500px) rotateX(60deg) scale(2)',
          transformOrigin: 'top center'
        }}
      />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <h2
          ref={titleRef}
          className="font-display font-bold text-6xl md:text-[100px] text-[var(--vortex-text)] mb-32 tracking-tighter uppercase leading-none drop-shadow-md"
        >
          Curate <br />
          <span className="italic text-[var(--glitch-red)] outline-text"
            style={{ WebkitTextStroke: '2px var(--vortex-text)', color: 'transparent' }}>
            Destruction.
          </span>
        </h2>

        {/* The maximalist grid layout - overlapping starts naturally and distorts further on scroll */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto items-start mt-20">
          {MOCK_EVENTS.map((item, i) => (
            <motion.div
              key={item.id}
              className={`event-panel glass-panel group relative rounded-none p-6 md:p-10 cursor-pointer overflow-hidden transition-colors border-2
                          ${i === 1 ? 'md:mt-40' : ''} ${i === 2 ? 'lg:-mt-20' : ''}`}
              style={{ borderColor: item.theme }}
              whileHover={{
                scale: 1.05,
                zIndex: 50,
                skewX: [-2, 2, -2, 0],
                filter: ['hue-rotate(90deg)', 'hue-rotate(-90deg)', 'hue-rotate(0deg)']
              }}
              transition={{ duration: 0.2 }}
            >
              {/* Skeuomorphic inner tactical layer */}
              <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br from-white/10 to-transparent skeuomorphic-noise" />

              <div className="relative z-10 flex flex-col h-full">
                <span className="font-mono text-xs text-[var(--vortex-text)]/70 uppercase mb-4 tracking-widest">{item.date}{" // "}{item.loc}</span>
                <h3 className="font-display font-bold text-3xl md:text-4xl text-[var(--vortex-text)] uppercase leading-none mb-12 drop-shadow-sm">
                  {item.title}
                </h3>

                <div className="mt-auto flex justify-between items-center relative">
                  <motion.button
                    className="font-mono text-xs font-bold uppercase tracking-widest px-4 py-2 border border-[var(--vortex-text)] hover:bg-[var(--vortex-text)] hover:text-[var(--vortex-bg)] transition-colors"
                  >
                    Acquire Access
                  </motion.button>
                  {/* Decorative acid icon */}
                  <div className="w-6 h-6 rounded-full border border-current opacity-50 flex items-center justify-center animate-pulse" style={{ color: item.theme }}>
                    ✕
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
