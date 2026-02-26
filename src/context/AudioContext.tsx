'use client';

import React, { createContext, useContext, useEffect, useRef, useState } from 'react';

interface AudioContextType {
  playSplash: () => void;
  playFlow: () => void;
  isMuted: boolean;
  toggleMute: () => void;
}

const GlobalAudioContext = createContext<AudioContextType | undefined>(undefined);

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [isMuted, setIsMuted] = useState(true); // Default muted for browsers
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    // Only initialize on first user interaction to comply with autoplay policies
    const initAudio = () => {
      if (!audioCtxRef.current) {
        const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (AudioContextClass) {
          audioCtxRef.current = new AudioContextClass();
          setIsMuted(false);

          // Remove listeners once initialized
          document.removeEventListener('click', initAudio);
          document.removeEventListener('keydown', initAudio);
        }
      }
    };

    document.addEventListener('click', initAudio);
    document.addEventListener('keydown', initAudio);

    return () => {
      document.removeEventListener('click', initAudio);
      document.removeEventListener('keydown', initAudio);
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(console.error);
      }
    };
  }, []);

  // Synthesize a fluid "splash" sound (dopamine hit)
  const playSplash = () => {
    if (isMuted || !audioCtxRef.current) return;

    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    // Soft bubble/splash sound
    osc.type = 'sine';

    // Frequency sweep down to simulate a drop
    osc.frequency.setValueAtTime(600, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.3);

    // Volume envelope
    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.1, ctx.currentTime + 0.05); // low volume
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);

    // Filter to make it sound "underwater"
    filter.type = 'lowpass';
    filter.frequency.value = 800;

    osc.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.3);

    // Also trigger subtle haptic feedback on mobile
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(40); // 40ms subtle vibration
    }
  };

  // Synthesize a continuous "flowing" ambient noise
  const playFlow = () => {
    if (isMuted || !audioCtxRef.current) return;

    // To keep it simple, we just play a very low, quick ambient sweep
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 0.5, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseBuffer.length; i++) {
      output[i] = Math.random() * 2 - 1; // white noise
    }

    const whiteNoise = ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.5);

    const gainNode = ctx.createGain();
    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.2); // Extremely low vol
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);

    whiteNoise.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    whiteNoise.start();
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  return (
    <GlobalAudioContext.Provider value={{ playSplash, playFlow, isMuted, toggleMute }}>
      {children}
    </GlobalAudioContext.Provider>
  );
}

export function useAudio() {
  const context = useContext(GlobalAudioContext);
  if (context === undefined) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
}
