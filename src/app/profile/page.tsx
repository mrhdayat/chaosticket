'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

const DRAG_ITEMS = [
  { id: 1, type: 'ticket', text: 'VOID PASS // 001', color: 'var(--acid-magenta)', w: 'w-64', h: 'h-32', rot: -5, x: '10%', y: '50%' },
  { id: 2, type: 'blob', text: '', color: 'var(--acid-yellow)', w: 'w-48', h: 'h-48', rot: 15, x: '70%', y: '45%' },
  { id: 3, type: 'ticket', text: 'ACID BATH // BACKSTAGE', color: 'var(--vortex-text)', w: 'w-72', h: 'h-24', rot: 8, x: '20%', y: '80%' },
  { id: 4, type: 'blob', text: '', color: 'var(--glitch-red)', w: 'w-64', h: 'h-64', rot: -20, x: '60%', y: '75%' },
];

export default function ProfilePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeDrags, setActiveDrags] = useState<number>(0);

  return (
    <div
      ref={containerRef}
      className="relative min-h-[120vh] w-full pt-32 pb-24 overflow-hidden bg-[var(--vortex-bg)]"
    >
      {/* Background Graphic */}
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
        <h1 className="font-display font-bold text-[30vw] leading-none text-white uppercase tracking-tighter">
          CACHE
        </h1>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 pointer-events-none mt-12">
        <motion.h1
          className="font-display font-bold text-5xl md:text-8xl text-[var(--vortex-text)] text-kinetic uppercase leading-none drop-shadow-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ fontVariationSettings: activeDrags > 0 ? '"wght" 900' : '"wght" 400', filter: activeDrags > 0 ? 'drop-shadow(5px 5px 0 var(--glitch-red))' : 'none' }}
        >
          Your <br />
          <span className="italic text-[var(--acid-yellow)]">Stash.</span>
        </motion.h1>
        <p className="mt-8 text-[var(--vortex-text)]/70 font-mono text-xs md:text-sm max-w-lg uppercase tracking-widest leading-relaxed">
          [System Prompt]: Reclaim your assets. <br />
          Drag to organize the chaos. <br />
          Do not feed the void.
        </p>
      </div>

      {/* Interactive Draggable Area */}
      <div className="absolute inset-0 top-32 lg:top-0 z-20 overflow-hidden">
        {DRAG_ITEMS.map((item, index) => {

          if (item.type === 'ticket') {
            return (
              <motion.div
                key={item.id}
                drag
                dragConstraints={containerRef}
                dragElastic={0.1}
                dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }}
                onDragStart={() => {
                  setActiveDrags(prev => prev + 1);
                }}
                onDragEnd={() => {
                  setActiveDrags(prev => prev - 1);
                }}
                whileDrag={{ scale: 1.05, cursor: 'grabbing', filter: 'contrast(1.5)', zIndex: 50 }}
                whileHover={{ scale: 1.02, cursor: 'grab' }}
                initial={{ opacity: 0, scale: 0, rotate: 0 }}
                animate={{ opacity: 1, scale: 1, rotate: item.rot }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`absolute ${item.w} ${item.h} glass-panel border-4 flex flex-col justify-between p-4 shadow-2xl skeuomorphic-noise cursor-grab bg-black/80`}
                style={{
                  borderColor: item.color,
                  top: item.y,
                  left: item.x,
                  boxShadow: `8px 8px 0 ${item.color}40`
                }}
              >
                <div className="w-full flex justify-between border-b-2 border-dashed pb-2" style={{ borderColor: item.color }}>
                  <span className="font-mono text-[10px] uppercase text-white">Admit One</span>
                  <span className="font-mono text-[10px] uppercase text-white">#00{item.id}</span>
                </div>
                <div className="font-display text-xl md:text-2xl font-bold uppercase leading-none overflow-hidden" style={{ color: item.color }}>
                  {item.text}
                </div>
                {/* Barcode mock */}
                <div className="h-4 w-full opacity-50" style={{ backgroundImage: `repeating-linear-gradient(to right, ${item.color}, ${item.color} 2px, transparent 2px, transparent 4px, ${item.color} 4px, ${item.color} 5px, transparent 5px, transparent 8px)` }} />
              </motion.div>
            )
          }

          return (
            <motion.div
              key={item.id}
              drag
              dragConstraints={containerRef}
              dragElastic={0.2}
              onDragStart={() => {
                setActiveDrags(prev => prev + 1);
              }}
              onDragEnd={() => {
                setActiveDrags(prev => prev - 1);
              }}
              whileDrag={{ scale: 1.1, cursor: 'grabbing', filter: 'blur(0px)' }}
              whileHover={{ scale: 1.05, cursor: 'grab' }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: 0.6,
                scale: 1,
                borderRadius: ["40% 60% 70% 30% / 40% 50% 60% 50%", "60% 40% 30% 70% / 60% 30% 70% 40%", "40% 60% 70% 30% / 40% 50% 60% 50%"]
              }}
              transition={{
                opacity: { duration: 0.8, delay: index * 0.2 },
                scale: { duration: 0.8, delay: index * 0.2, type: 'spring' },
                borderRadius: { duration: 8, repeat: Infinity, ease: 'linear' }
              }}
              className={`absolute ${item.w} ${item.h} mix-blend-difference cursor-grab blur-md`}
              style={{
                backgroundColor: item.color,
                top: item.y,
                left: item.x,
              }}
            />
          )
        })}
      </div>
    </div>
  );
}
