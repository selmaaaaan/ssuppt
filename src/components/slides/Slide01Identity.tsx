import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../../data/presentationData';
import { SafeImage } from '../shared/SafeImage';
import { StarSpark } from '../shared/BrandMotifs';

interface Slide01Props {
  onNext: () => void;
}

export const Slide01Identity: React.FC<Slide01Props> = ({ onNext }) => {
  const accentLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!accentLineRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        accentLineRef.current,
        { scaleX: 0, transformOrigin: 'left center' },
        { scaleX: 1, duration: 0.9, ease: 'power3.out', delay: 0.25 }
      );
    });
    return () => ctx.revert();
  }, []);

  const marqueeItems = [
    'ANNUAL BLUEPRINT 2026–27',
    'SHAMSUL HUDA STUDENTS’ UNION',
    'CAU–DSU EVALUATION PANEL',
    'IDEAS · LEADERSHIP · OPPORTUNITIES',
  ];

  return (
    <section
      aria-label="Slide 1: The Identity"
      className="relative w-full h-full bg-[#1E45FB] text-white overflow-hidden flex flex-col justify-between select-none"
    >
      {/* Subtle architectural cobalt grid & grain */}
      <div className="absolute inset-0 editorial-grid-dark opacity-50 pointer-events-none" />
      <div className="absolute inset-0 grain-overlay pointer-events-none" />

      {/* Top Institutional Header Bar */}
      <motion.div
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex items-center justify-between px-8 lg:px-14 pt-8"
      >
        <div className="flex items-center gap-4">
          <div className="bg-white rounded-md p-1.5 shadow-sm flex items-center justify-center">
            <SafeImage
              src={ASSETS.academyLogo}
              alt="Shamsul Huda Islamic Academy official crest"
              className="h-11 w-auto object-contain"
              darkFallback={false}
            />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-semibold tracking-[0.18em] uppercase text-white/90">
              Shamsul Huda Islamic Academy
            </span>
            <span className="text-xs text-white/75 tracking-wide">
              Kuttikkattoor · Affiliated to Darul Huda Islamic University
            </span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-3 text-xs font-mono-tabular tracking-[0.16em] uppercase text-[#CDF22B]">
          <StarSpark className="w-4 h-4 text-[#CDF22B]" />
          <span>CAU–DSU Evaluation Deck · 2026–27</span>
        </div>
      </motion.div>

      {/* Center Hero Composition (Reference-inspired giant lime condensed headline + layered campus photography) */}
      <div className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 px-8 lg:px-14 py-4 max-w-[1440px] w-full mx-auto">
        {/* Left 7 Columns: Monumental Acid Lime Typography */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 mb-3 text-xs font-semibold tracking-[0.2em] uppercase text-[#CDF22B]"
          >
            <span>01 / Institutional Identity</span>
            <span aria-hidden="true">·</span>
            <span>Annual Blueprint 2026–27</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-extrabold uppercase text-[#CDF22B] leading-[0.88] tracking-[-0.02em] text-[clamp(3.25rem,6.5vw,6.25rem)] text-balance"
          >
            SHAMSUL HUDA
            <br />
            <span className="text-white">STUDENTS&apos; UNION</span>
          </motion.h1>

          <div
            ref={accentLineRef}
            className="h-[2px] w-36 bg-[#CDF22B] my-5"
            aria-hidden="true"
          />

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg lg:text-2xl font-medium text-white/95 max-w-xl leading-snug"
          >
            &ldquo;Building a campus of ideas, leadership and opportunities.&rdquo;
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 flex flex-wrap items-center gap-6"
          >
            <button
              type="button"
              onClick={(e) => {
                e.currentTarget.blur();
                onNext();
              }}
              className="group inline-flex items-center gap-3 bg-[#CDF22B] text-[#16171B] font-bold text-sm tracking-wide uppercase px-6 py-3 rounded-sm hover:bg-white transition-colors duration-200 cursor-pointer"
            >
              <span>Begin Keynote</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-5 text-xs text-white/80 font-mono-tabular">
              <div>
                <span className="block text-[#CDF22B] font-semibold text-sm">07 SLIDES</span>
                <span>7-Minute Keynote</span>
              </div>
              <span className="h-6 w-px bg-white/25" aria-hidden="true" />
              <div>
                <span className="block text-[#CDF22B] font-semibold text-sm">09 INITIATIVES</span>
                <span>2026–27 Blueprint</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right 5 Columns: Framed Architectural Campus Photograph */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 relative flex items-center justify-center"
        >
          <div className="relative w-full aspect-[4/3] max-h-[430px] rounded-md overflow-hidden border-2 border-[#CDF22B] shadow-2xl bg-[#16171B]">
            <SafeImage
              src={ASSETS.campusPhoto}
              alt="Shamsul Huda Islamic Academy Campus Building"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#16171B]/85 via-transparent to-[#1E45FB]/20 pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
              <div>
                <p className="text-[11px] font-mono-tabular uppercase tracking-[0.16em] text-[#CDF22B]">
                  Campus Ground · Kuttikkattoor
                </p>
                <p className="text-sm font-semibold text-white">
                  Shamsul Huda Islamic Academy
                </p>
              </div>
              <StarSpark className="w-6 h-6 text-[#CDF22B] shrink-0" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Tilted Acid-Lime Marquee Strip (Signature Motif from Reference Design) */}
      <div className="relative z-10 pb-20 pt-1 overflow-hidden">
        <div className="bg-[#CDF22B] text-[#16171B] py-2.5 border-y border-[#16171B]/15 -rotate-[1deg] scale-[1.02]">
          <div className="animate-marquee">
            {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((text, idx) => (
              <div
                key={idx}
                className="flex items-center gap-6 px-6 font-display font-bold text-lg lg:text-xl tracking-wider uppercase whitespace-nowrap"
              >
                <span>{text}</span>
                <StarSpark className="w-4 h-4 text-[#1E45FB]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
