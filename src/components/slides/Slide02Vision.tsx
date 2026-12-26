import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { VISION_PILLARS } from '../../data/presentationData';
import { LimeArrowDisc, StarSpark } from '../shared/BrandMotifs';

export const Slide02Vision: React.FC = () => {
  const [activePillar, setActivePillar] = useState<number>(0);

  return (
    <section
      aria-label="Slide 2: Our Vision"
      className="relative w-full h-full bg-[#16171B] text-white overflow-hidden flex flex-col justify-between px-8 lg:px-14 pt-8 pb-16 select-none"
    >
      <div className="absolute inset-0 editorial-grid-dark opacity-60 pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] w-full mx-auto flex-1 flex flex-col justify-center gap-7">
        {/* Top Row: Section Kicker & Core Manifesto Vision Quote */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-b border-white/15 pb-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-2.5 text-xs font-mono-tabular uppercase tracking-[0.18em] text-[#CDF22B] mb-2">
              <StarSpark className="w-4 h-4" />
              <span>02 / Our Vision</span>
            </div>
            <h2 className="font-display font-extrabold uppercase text-white leading-[0.9] tracking-[-0.02em] text-[clamp(2.75rem,5vw,4.75rem)] text-balance">
              THE GLOBAL CAMPUS <span className="text-[#CDF22B]">VISION</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs uppercase tracking-[0.16em] text-white/55 mb-2 font-medium">
              Core Manifesto Mandate
            </p>
            <blockquote className="text-lg lg:text-[22px] font-medium text-white/95 leading-snug">
              &ldquo;Send students to national-level debates, conclaves, and prepare them to face changing technology.&rdquo;
            </blockquote>
          </motion.div>
        </div>

        {/* Three Architectural Pillars (Reference Bento Card Rhythm: Dark / Cobalt Accent / Dark) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {VISION_PILLARS.map((pillar, idx) => {
            const isHighlighted = activePillar === idx;
            return (
              <motion.button
                key={pillar.index}
                type="button"
                onClick={(e) => {
                  e.currentTarget.blur();
                  setActivePillar(idx);
                }}
                onMouseEnter={() => setActivePillar(idx)}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.14 + idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`text-left rounded-md p-6 lg:p-7 flex flex-col justify-between min-h-[280px] lg:min-h-[320px] border transition-colors duration-200 cursor-pointer ${
                  isHighlighted
                    ? 'bg-[#1E45FB] border-[#CDF22B] text-white'
                    : 'bg-[#202227] border-white/10 text-white hover:border-white/30'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span
                      className={`font-mono-tabular text-xs tracking-[0.18em] uppercase block mb-2 ${
                        isHighlighted ? 'text-[#CDF22B]' : 'text-white/50'
                      }`}
                    >
                      Pillar {pillar.index}
                    </span>
                    <h3 className="font-display font-bold uppercase text-3xl lg:text-4xl leading-[0.95] tracking-tight text-white">
                      {pillar.title}
                    </h3>
                  </div>
                  <LimeArrowDisc
                    className={isHighlighted ? 'rotate-45' : ''}
                  />
                </div>

                <div className="mt-6 pt-5 border-t border-white/15">
                  <p className="text-base lg:text-lg font-medium text-white/95 leading-relaxed mb-3">
                    {pillar.statement}
                  </p>
                  <p
                    className={`text-xs font-mono-tabular uppercase tracking-wider ${
                      isHighlighted ? 'text-[#CDF22B]' : 'text-white/60'
                    }`}
                  >
                    {pillar.focusArea}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
