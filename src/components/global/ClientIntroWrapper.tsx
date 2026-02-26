'use client';

import { useState, useEffect } from 'react';
import LoadingScreen from '@/components/global/LoadingScreen';

export default function ClientIntroWrapper({ children }: { children: React.ReactNode }) {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    // Check session storage to see if user already saw the intro in this session
    const hasSeenIntro = sessionStorage.getItem('chaos-vortex-intro');
    if (hasSeenIntro) {
      setTimeout(() => setShowIntro(false), 0);
    }
  }, []);

  const handleIntroComplete = () => {
    setShowIntro(false);
    sessionStorage.setItem('chaos-vortex-intro', 'true');
  };

  return (
    <>
      {showIntro && <LoadingScreen onComplete={handleIntroComplete} />}
      {/* Hide the main content's scrollbar/interactivity until the intro finishes */}
      <div
        className="transition-opacity duration-1000"
        style={{ opacity: showIntro ? 0 : 1, pointerEvents: showIntro ? 'none' : 'auto' }}
      >
        {children}
      </div>
    </>
  );
}
