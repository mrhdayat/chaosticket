'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [hidden, setHidden] = useState(true);
  const [clicked, setClicked] = useState(false);
  const [hoveredEl, setHoveredEl] = useState<Element | null>(null);

  // Core physics config
  const cursorSpring = { damping: 20, stiffness: 200, mass: 0.5 };

  // Track mouse coordinates directly
  const mouseX = useRef(0);
  const mouseY = useRef(0);

  // Animated coordinates
  const x = useSpring(0, cursorSpring);
  const y = useSpring(0, cursorSpring);

  useEffect(() => {
    // Initial mount delay to prevent flash
    setTimeout(() => setHidden(false), 500);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.current = e.clientX;
      mouseY.current = e.clientY;

      if (hoveredEl) {
        // Magnetic snap math
        const rect = hoveredEl.getBoundingClientRect();
        const center = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
        const distance = { x: e.clientX - center.x, y: e.clientY - center.y };

        // Snap cursor to center of element + slight pull towards mouse
        x.set(center.x + (distance.x * 0.1) - 16);
        y.set(center.y + (distance.y * 0.1) - 16);
      } else {
        // Normal tracking
        x.set(e.clientX - 16);
        y.set(e.clientY - 16);
      }
    };

    const handleMouseLeave = () => setHidden(true);
    const handleMouseEnter = () => setHidden(false);

    const handleInteractStart = () => setClicked(true);
    const handleInteractEnd = () => setClicked(false);

    window.addEventListener('mousemove', handleMouseMove);
    document.body.addEventListener('mouseleave', handleMouseLeave);
    document.body.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('mousedown', handleInteractStart);
    window.addEventListener('mouseup', handleInteractEnd);

    // Track when hovering over clickable elements
    const manageMagneticElements = () => {
      const interactables = document.querySelectorAll('a, button, input, [role="button"], .glass-panel');
      interactables.forEach((el) => {
        // Prevent duplicate bound events
        if (!el.hasAttribute('data-magnetic-bound')) {
          el.setAttribute('data-magnetic-bound', 'true');

          el.addEventListener('mouseenter', () => setHoveredEl(el));
          el.addEventListener('mouseleave', () => {
            setHoveredEl(null);
            // Instantly snap back to mouse position to prevent lag
            x.set(mouseX.current - 16);
            y.set(mouseY.current - 16);
          });
        }
      });
    };

    manageMagneticElements();
    const observer = new MutationObserver(manageMagneticElements);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
      document.body.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mousedown', handleInteractStart);
      window.removeEventListener('mouseup', handleInteractEnd);
      observer.disconnect();
    };
  }, [x, y, hoveredEl]);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[9999] flex items-center justify-center mix-blend-difference"
        style={{
          x: x,
          y: y,
          opacity: hidden ? 0 : 1,
        }}
        animate={{
          scale: clicked ? 0.8 : hoveredEl ? 2.5 : 1,
          backgroundColor: hoveredEl ? '#FFFFFF' : 'rgba(255,255,255,0)',
          borderWidth: hoveredEl ? '0px' : '1px',
          borderColor: 'rgba(255,255,255,1)',
        }}
        transition={{ duration: 0.2 }}
      >
        <motion.div
          className="w-1.5 h-1.5 bg-white rounded-full"
          animate={{
            scale: hoveredEl ? 0 : 1,
            opacity: hoveredEl ? 0 : 1
          }}
          transition={{ duration: 0.2 }}
        />
      </motion.div>
    </>
  );
}
