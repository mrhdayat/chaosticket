'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [loadingText, setLoadingText] = useState('');
  const [isFinished, setIsFinished] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const [shards, setShards] = useState<{ top: number, left: number, rot: number }[]>([]);

  useEffect(() => {
    setShards([...Array(12)].map(() => ({
      top: Math.random() * 80 + 10,
      left: Math.random() * 80 + 10,
      rot: Math.random() * 90
    })));
  }, []);

  const fullText = "Spinning Chaos Vortex...";

  useEffect(() => {
    // Typewriter effect
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setLoadingText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);

        // After typing finishes, trigger chaos burst
        if (containerRef.current) {
          gsap.to('.glass-shard', {
            scale: "random(1.5, 3)",
            rotation: "random(-45, 45)",
            x: "random(-200, 200)",
            y: "random(-200, 200)",
            opacity: 0,
            duration: 1,
            stagger: 0.1,
            ease: "power4.out",
            onComplete: () => {
              setIsFinished(true);
            }
          });
        }
      }
    }, 50); // fast erratic typing

    return () => clearInterval(typingInterval);
  }, [fullText]);

  useEffect(() => {
    if (isFinished) {
      const exitTimer = setTimeout(() => {
        onComplete();
      }, 800); // Wait for exit animation
      return () => clearTimeout(exitTimer);
    }
  }, [isFinished, onComplete]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          ref={containerRef}
          className="fixed inset-0 z-[1000] flex flex-col items-center justify-center bg-[var(--vortex-bg)] overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            filter: "brightness(2) contrast(1.5)", // Skeuomorphic metallic flash out
            transition: { duration: 0.8, ease: [0.645, 0.045, 0.355, 1] }
          }}
        >
          {/* Static noise overlay */}
          <div className="absolute inset-0 z-0 opacity-40 mix-blend-overlay pointer-events-none skeuomorphic-noise animate-pulse" />

          {/* Core Content */}
          <div className="relative z-20 flex flex-col items-center justify-center h-full w-full">

            {/* Blinking Static / Acid Burst behind text */}
            <motion.div
              className="absolute w-[50vw] h-[50vw] max-w-[500px] max-h-[500px] rounded-full blur-[100px] -z-10"
              style={{
                background: 'radial-gradient(circle, var(--acid-magenta) 0%, transparent 70%)',
              }}
              animate={{
                scale: [0.8, 1.5, 0.9],
                opacity: [0.8, 0.2, 0.9],
              }}
              transition={{
                duration: 0.5,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "linear" // Chaotic jagged animation
              }}
            />

            {/* Typing text */}
            <motion.h1
              className="font-display font-bold text-3xl md:text-5xl lg:text-7xl text-[var(--vortex-text)] tracking-tighter text-center px-4 drop-shadow-[0_0_20px_var(--vortex-text)]"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              {loadingText}
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.1, repeat: Infinity, repeatType: "reverse" }}
                className="inline-block w-4 h-8 md:h-14 ml-2 bg-[var(--glitch-red)] align-middle"
              />
            </motion.h1>
          </div>

          {/* Glass shards for the burst out reveal */}
          <div className="absolute inset-0 flex flex-wrap justify-center items-center pointer-events-none z-30">
            {/* Creating a grid of glass panels to blow outward */}
            {shards.map((shard, i) => (
              <div key={i} className="glass-shard glass-panel absolute w-32 h-32 md:w-64 md:h-64 rounded-md"
                style={{
                  top: `${shard.top}%`,
                  left: `${shard.left}%`,
                  transform: `translate(-50%, -50%) rotate(${shard.rot}deg)`
                }}
              />
            ))}
          </div>

        </motion.div>
      )}
    </AnimatePresence>
  );
}
