import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { RotateCcw } from 'lucide-react';
import { ASSETS } from '../../data/presentationData';
import { SafeImage } from '../shared/SafeImage';
import { StarSpark } from '../shared/BrandMotifs';

interface Slide08Props {
  onRestart: () => void;
}

export const Slide08RoadAhead: React.FC<Slide08Props> = ({ onRestart }) => {
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ringRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(ringRef.current, {
        rotation: 360,
        duration: 42,
        repeat: -1,
        ease: 'none',
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section
      aria-label="Slide 7: The Road Ahead"
      className="relative w-full h-full bg-[#1E45FB] text-white overflow-hidden flex flex-col justify-between px-8 lg:px-14 pt-8 pb-20 select-none"
    >
      <div className="absolute inset-0 editorial-grid-dark opacity-50 pointer-events-none" />

      {/* Subtle Rotating Geometric Orbit */}
      <div
        ref={ringRef}
        className="absolute -right-40 -bottom-40 w-[520px] h-[520px] rounded-full border border-[#CDF22B]/25 pointer-events-none flex items-center justify-center"
        aria-hidden="true"
      >
        <div className="w-[360px] h-[360px] rounded-full border border-white/15" />
      </div>

      {/* Top Crest Bar */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3.5">
          <div className="bg-white rounded-md p-1.5 shadow-sm">
            <SafeImage
              src={ASSETS.academyLogo}
              alt="Shamsul Huda Islamic Academy Logo"
              className="h-10 w-auto object-contain"
              darkFallback={false}
            />
          </div>
          <div className="text-xs">
            <span className="block font-bold uppercase tracking-[0.16em] text-white">
              Shamsul Huda Students&apos; Union
            </span>
            <span className="block text-white/75">Annual Blueprint 2026–27</span>
          </div>
        </div>

        <span className="text-xs font-mono-tabular uppercase tracking-[0.18em] text-[#CDF22B]">
          07 / Closing Statement
        </span>
      </div>

      {/* Center Monumental Closing Statement */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto flex-1 flex flex-col justify-center items-start">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-2.5 text-xs font-mono-tabular uppercase tracking-[0.2em] text-[#CDF22B] mb-4"
        >
          <StarSpark className="w-4 h-4" />
          <span>The Road Ahead</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-extrabold uppercase leading-[0.88] tracking-[-0.02em] text-[clamp(3.25rem,7vw,6.75rem)] text-white text-balance max-w-5xl"
        >
          THE FUTURE IS BUILT{' '}
          <span className="text-[#CDF22B]">TOGETHER.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 text-xl lg:text-3xl font-medium text-white/95 max-w-3xl leading-snug"
        >
          &ldquo;One Union. Many Voices. A Campus of Possibilities.&rdquo;
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 flex flex-wrap items-center gap-6"
        >
          <div className="bg-[#16171B] border border-[#CDF22B]/60 rounded-md px-5 py-3 text-xs font-mono-tabular uppercase tracking-wider">
            <span className="text-[#CDF22B] block font-semibold">
              Panel Evaluation Format
            </span>
            <span className="text-white/85">
              7-Minute Blueprint Presentation · 3-Minute Q&amp;A Ready
            </span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.currentTarget.blur();
              onRestart();
            }}
            className="inline-flex items-center gap-2.5 bg-[#CDF22B] text-[#16171B] font-bold text-xs uppercase tracking-wider px-5 py-3.5 rounded-sm hover:bg-white transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Return to Slide 01</span>
          </button>
        </motion.div>
      </div>

      {/* Bottom Institutional Attribution */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-4 text-xs text-white/75 font-mono-tabular">
        <span>SHAMSUL HUDA STUDENTS&apos; UNION · ANNUAL BLUEPRINT 2026–27</span>
        <span>SHAMSUL HUDA ISLAMIC ACADEMY, KUTTIKKATTOOR</span>
      </div>
    </section>
  );
};
