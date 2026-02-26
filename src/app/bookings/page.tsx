'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function BookingsPage() {
  const [email, setEmail] = useState('');
  const [isValid, setIsValid] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const bgTextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Parallax scrolling for huge background text
      gsap.to(bgTextRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5,
        },
        y: '30vh',
        opacity: 0.1,
        ease: 'none'
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setEmail(val);

    // Chaotic validation logic
    if (val.includes('@') && val.includes('.')) {
      if (!isValid) {
        setIsValid(true);
      }
    } else {
      setIsValid(false);
    }
  };

  return (
    <div ref={containerRef} className="relative min-h-[150vh] w-full pt-32 pb-24 overflow-hidden bg-[var(--vortex-bg)] flex flex-col items-center">

      {/* Extreme Parallax Background Typography */}
      <div
        ref={bgTextRef}
        className="absolute top-10 left-0 w-full whitespace-nowrap pointer-events-none opacity-20 -z-10 flex flex-col gap-8"
      >
        <h1 className="font-display font-bold text-[20vw] leading-none text-[var(--acid-yellow)] uppercase tracking-tighter opacity-20">
          SOLD OUT SOLD OUT
        </h1>
        <h1 className="font-display font-bold text-[20vw] leading-none text-[var(--acid-magenta)] uppercase tracking-tighter opacity-20 ml-[-10vw]">
          WAITLIST ACTIVE
        </h1>
        <h1 className="font-display font-bold text-[20vw] leading-none text-[var(--glitch-red)] uppercase tracking-tighter opacity-20 ml-[-5vw]">
          SECURE SECTOR
        </h1>
      </div>

      <div className="container mx-auto px-6 md:px-12 max-w-2xl relative z-10 mt-24">
        <motion.div
          className="glass-panel p-8 md:p-12 border-4 border-[var(--vortex-text)] bg-black/80 relative overflow-hidden skeuomorphic-noise"
          initial={{ opacity: 0, scale: 0.9, filter: 'contrast(2)' }}
          animate={{ opacity: 1, scale: 1, filter: 'contrast(1)' }}
          transition={{ duration: 0.8, ease: "circOut" }}
          style={{ boxShadow: '10px 10px 0px var(--glitch-red)' }}
        >
          {/* Glitch Overlay scanline */}
          <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.2)_50%)] bg-[length:100%_4px] z-20 mix-blend-overlay opacity-50"></div>

          <h2 className="font-mono text-xl md:text-2xl text-[var(--glitch-red)] mb-2 uppercase font-bold tracking-widest text-kinetic border-b-2 border-dashed border-[var(--glitch-red)] pb-4 inline-block">
            Sys.Term / / Access Override
          </h2>

          <h1 className="font-display text-5xl md:text-6xl text-[var(--vortex-text)] mt-8 mb-12 uppercase leading-none tracking-tighter drop-shadow-md">
            Enter <span className="text-[var(--acid-yellow)] italic blur-[1px]">Void</span>
          </h1>

          <form className="flex flex-col gap-8 relative z-30" onSubmit={(e) => e.preventDefault()}>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-mono font-bold tracking-widest text-[var(--vortex-text)]/50 uppercase">
                &gt; Initialize Handshake [Email]
              </label>
              <div className="relative group">
                <input
                  type="email"
                  value={email}
                  onChange={handleEmailChange}
                  className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b-4 border-[var(--vortex-text)]/30 focus:border-[var(--acid-yellow)] rounded-none py-4 px-2 outline-none transition-colors duration-300 font-mono text-xl md:text-2xl text-[var(--vortex-text)] uppercase placeholder:text-[var(--vortex-text)]/20"
                  placeholder="USER@MAINFRAME.COM"
                  spellCheck={false}
                />
                <AnimatePresence>
                  {isValid && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0 }}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--acid-yellow)] font-mono text-2xl animate-pulse"
                    >
                      [OK]
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05, skewX: -5 }}
              whileTap={{ scale: 0.95 }}
              className={`mt-8 py-6 uppercase font-display text-2xl md:text-3xl font-bold tracking-tighter transition-all duration-100 ${isValid
                ? 'bg-[var(--acid-yellow)] text-black border-4 border-black hover:bg-[var(--acid-magenta)] hover:text-white'
                : 'bg-transparent text-[var(--vortex-text)]/20 border-4 border-[var(--vortex-text)]/20 cursor-not-allowed line-through'
                }`}
            >
              Confirm Injection
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
