import React from 'react';
import { motion } from 'framer-motion';
import { Award, ArrowRight } from 'lucide-react';
import { AWARDS, EXPECTED_IMPACTS } from '../../data/presentationData';
import { StarSpark } from '../shared/BrandMotifs';

export const Slide05Recognition: React.FC = () => {
  return (
    <section
      aria-label="Slide 4: Recognition and Impact"
      className="relative w-full h-full bg-[#F4F5F7] text-[#16171B] overflow-hidden flex flex-col justify-between px-8 lg:px-14 pt-8 pb-16 select-none"
    >
      <div className="absolute inset-0 editorial-grid-light opacity-70 pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] w-full mx-auto flex-1 flex flex-col justify-center gap-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#16171B]/15 pb-5">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-2 text-xs font-mono-tabular uppercase tracking-[0.18em] text-[#1E45FB] font-semibold mb-1.5">
              <StarSpark className="w-4 h-4 text-[#1E45FB]" />
              <span>04 / Recognition &amp; Impact</span>
            </div>
            <h2 className="font-display font-extrabold uppercase text-[#16171B] leading-[0.9] tracking-[-0.02em] text-[clamp(2.5rem,4.6vw,4.3rem)]">
              CELEBRATING <span className="text-[#1E45FB]">EXCELLENCE</span>
            </h2>
          </motion.div>

          <p className="text-xs lg:text-sm text-[#16171B]/75 max-w-md leading-relaxed">
            Four institutional manifesto honours paired with five projected outcomes for the 2026–27 academic cycle.
          </p>
        </div>

        {/* Two-Column Split: Awards (Left 7 cols) + Expected Impact (Right 5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Left: 4 Manifesto Awards (Styled cleanly like reference's "Celebrating Excellence" rows) */}
          <div className="lg:col-span-7 bg-[#16171B] text-white rounded-md p-6 lg:p-7 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono-tabular uppercase tracking-[0.16em] text-[#CDF22B]">
                Manifesto Recognition Honours
              </span>
              <Award className="w-5 h-5 text-[#CDF22B]" aria-hidden="true" />
            </div>

            <div className="divide-y divide-white/15">
              {AWARDS.map((award, idx) => (
                <motion.div
                  key={award.index}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 + idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                  className="py-4 first:pt-2 last:pb-2 flex items-center justify-between gap-4"
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span className="font-mono-tabular text-xs font-semibold text-[#CDF22B] shrink-0">
                      {award.index}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display font-bold uppercase text-2xl lg:text-3xl tracking-tight text-white leading-none">
                        {award.title}
                      </h3>
                      <p className="text-xs lg:text-sm text-white/65 mt-1 truncate">
                        {award.scope}
                      </p>
                    </div>
                  </div>
                  <span className="hidden sm:inline-block text-[11px] font-mono-tabular uppercase tracking-wider text-white/50 shrink-0">
                    SSU Honour
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Projected Expected Impact */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 bg-[#1E45FB] text-white rounded-md p-6 lg:p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-mono-tabular uppercase tracking-[0.16em] text-[#CDF22B]">
                  Projected Outcomes · 2026–27
                </span>
              </div>
              <h3 className="font-display font-bold uppercase text-3xl leading-tight mb-2">
                EXPECTED BLUEPRINT IMPACT
              </h3>
              <p className="text-xs text-white/80 mb-5 leading-relaxed">
                Projected institutional gains anticipated from implementing the 2026–27 programme calendar (distinct from prior completed metrics).
              </p>

              <ul className="space-y-3">
                {EXPECTED_IMPACTS.map((impact, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm lg:text-[15px] font-medium text-white/95 border-b border-white/15 pb-2.5 last:border-b-0"
                  >
                    <ArrowRight className="w-4 h-4 text-[#CDF22B] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{impact}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 pt-3 border-t border-white/20 text-[11px] font-mono-tabular uppercase tracking-wider text-[#CDF22B]">
              Evaluated Against Stated SSU Manifesto Objectives
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
