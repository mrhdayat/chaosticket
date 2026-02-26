'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';

const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'Portfolios', href: '/portfolios' },
  { name: 'Curation', href: '/curation' },
  { name: 'Bookings', href: '/bookings' },
  { name: 'Profile', href: '/profile' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.645, 0.045, 0.355, 1], delay: 1 }}
      className="fixed top-0 left-0 right-0 z-[100] flex justify-center pointer-events-none pt-4 md:pt-6"
    >
      <motion.div
        layout
        className={`pointer-events-auto flex items-center justify-between transition-colors duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${scrolled
            ? 'h-[60px] px-8 rounded-full shadow-2xl gap-12 border border-[var(--acid-magenta)]/40 bg-[var(--vortex-bg)]/80 backdrop-blur-xl'
            : 'h-[80px] px-8 md:px-12 w-full max-w-[1400px] border-transparent bg-transparent'
          }`}
      >
        <Link href="/" className="relative z-10 group outline-none shrink-0">
          <motion.div
            className="flex items-center gap-2 overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.span
              initial={{ y: 50 }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 0.5, ease: [0.645, 0.045, 0.355, 1] }}
              className={`font-display font-bold tracking-tighter uppercase pl-2 transition-all duration-500 ${scrolled ? 'text-xl text-[var(--vortex-text)]' : 'text-2xl text-[var(--vortex-text)] drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]'}`}
            >
              Vortex<span className="text-[var(--glitch-red)]">.</span>
            </motion.span>
          </motion.div>
        </Link>

        {/* Navigation Links */}
        <motion.nav
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: {
              transition: { staggerChildren: 0.1, delayChildren: 0.8 },
            },
          }}
          className="hidden md:flex items-center gap-6 md:gap-8 mx-4"
        >
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <motion.div
                key={link.name}
                className="overflow-hidden"
                variants={{
                  hidden: { y: 40, opacity: 0, rotateX: -90 },
                  show: { y: 0, opacity: 1, rotateX: 0, transition: { duration: 0.8, ease: [0.645, 0.045, 0.355, 1] } },
                }}
              >
                <Link
                  href={link.href}
                  className={`relative py-2 text-xs font-mono uppercase tracking-[0.2em] transition-colors duration-300 outline-none ${isActive ? 'text-[var(--acid-yellow)] font-bold' : 'text-[var(--vortex-text)]/70 hover:text-[var(--vortex-text)] drop-shadow-sm'
                    }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[var(--acid-yellow)]"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </Link>
              </motion.div>
            );
          })}
        </motion.nav>
      </motion.div>
    </motion.header>
  );
}
