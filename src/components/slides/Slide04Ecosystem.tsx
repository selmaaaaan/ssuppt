import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Radio, PenTool, Scale, BookMarked, Camera, Layers } from 'lucide-react';
import { INITIATIVES, InitiativeItem } from '../../data/presentationData';
import { SafeImage } from '../shared/SafeImage';
import { StarSpark } from '../shared/BrandMotifs';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  'campus-radio': Radio,
  'write-up': PenTool,
  'debate-club': Scale,
  'hungry-scholar': BookMarked,
  'other-estate': Camera,
  'fifty-fifty': Layers,
};

export const Slide04Ecosystem: React.FC = () => {
  const [selected, setSelected] = useState<InitiativeItem | null>(null);

  return (
    <section
      aria-label="Slide 3: Our Programme Ecosystem"
      className="relative w-full h-full bg-[#16171B] text-white overflow-hidden flex flex-col justify-between px-8 lg:px-14 pt-8 pb-16 select-none"
    >
      <div className="absolute inset-0 editorial-grid-dark opacity-50 pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] w-full mx-auto flex-1 flex flex-col justify-center gap-5">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/15 pb-4">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-2 text-xs font-mono-tabular uppercase tracking-[0.18em] text-[#CDF22B] mb-1.5">
              <StarSpark className="w-4 h-4" />
              <span>03 / Our Programme Ecosystem</span>
            </div>
            <h2 className="font-display font-extrabold uppercase text-white leading-[0.9] tracking-[-0.02em] text-[clamp(2.5rem,4.4vw,4.2rem)]">
              NINE INITIATIVES. <span className="text-[#CDF22B]">ONE VISION.</span>
            </h2>
          </motion.div>

          <p className="text-xs lg:text-sm text-white/70 max-w-sm leading-relaxed">
            Click any initiative to inspect verified scope. Programmes awaiting operational briefs are marked as proposals.
          </p>
        </div>

        {/* 3x3 Editorial Grid of the 9 Initiatives */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {INITIATIVES.map((item, idx) => {
            const Icon = ICON_MAP[item.id];
            const isCobalt = item.highlightAccent === 'cobalt';
            const isLime = item.highlightAccent === 'lime';

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={(e) => {
                  e.currentTarget.blur();
                  setSelected(item);
                }}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.06 + idx * 0.035, ease: [0.16, 1, 0.3, 1] }}
                className={`group text-left rounded-md p-4 lg:p-5 border transition-colors duration-200 flex items-center justify-between gap-4 cursor-pointer min-h-[112px] ${
                  isCobalt
                    ? 'bg-[#1E45FB] border-[#1E45FB] hover:border-[#CDF22B]'
                    : isLime
                    ? 'bg-[#CDF22B] border-[#CDF22B] text-[#16171B] hover:bg-white'
                    : 'bg-[#202227] border-white/10 hover:border-[#CDF22B]'
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  {/* Visual Symbol or Verified Asset Thumbnail */}
                  <div
                    className={`w-14 h-14 rounded-sm shrink-0 flex items-center justify-center overflow-hidden border ${
                      isLime
                        ? 'bg-[#16171B] text-[#CDF22B] border-[#16171B]/15'
                        : 'bg-[#16171B] text-[#CDF22B] border-white/15'
                    }`}
                  >
                    {item.assetPath ? (
                      <SafeImage
                        src={item.assetPath}
                        alt={`${item.name} visual`}
                        className="w-full h-full object-contain p-1"
                      />
                    ) : Icon ? (
                      <Icon className="w-6 h-6 text-[#CDF22B]" aria-hidden="true" />
                    ) : (
                      <span className="font-mono-tabular text-sm font-bold">{item.index}</span>
                    )}
                  </div>

                  <div className="min-w-0">
                    <div
                      className={`text-[11px] font-mono-tabular uppercase tracking-wider mb-0.5 ${
                        isLime ? 'text-[#16171B]/70' : isCobalt ? 'text-[#CDF22B]' : 'text-white/55'
                      }`}
                    >
                      {item.index} · {item.category}
                    </div>
                    <h3
                      className={`font-display font-bold uppercase text-2xl leading-none truncate ${
                        isLime ? 'text-[#16171B]' : 'text-white'
                      }`}
                    >
                      {item.name}
                    </h3>
                    <p
                      className={`text-xs mt-1 truncate ${
                        isLime ? 'text-[#16171B]/80' : 'text-white/75'
                      }`}
                    >
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                <span
                  className={`w-8 h-8 rounded-full shrink-0 inline-flex items-center justify-center transition-transform duration-200 group-hover:scale-105 ${
                    isLime
                      ? 'bg-[#16171B] text-[#CDF22B]'
                      : 'bg-[#CDF22B] text-[#16171B]'
                  }`}
                  aria-hidden="true"
                >
                  <ArrowUpRight className="w-4 h-4" strokeWidth={2.4} />
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Clean Initiative Inspection Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-6"
            onClick={() => setSelected(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="initiative-dialog-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#202227] border border-white/20 rounded-md max-w-xl w-full p-7 text-white shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-4">
                <div>
                  <span className="text-xs font-mono-tabular uppercase tracking-[0.16em] text-[#CDF22B]">
                    Initiative {selected.index} · {selected.category}
                  </span>
                  <h3
                    id="initiative-dialog-title"
                    className="font-display font-extrabold uppercase text-4xl mt-1"
                  >
                    {selected.name}
                  </h3>
                  <p className="text-sm text-white/75 mt-0.5">{selected.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close initiative details"
                  className="p-2 rounded-sm bg-white/10 hover:bg-[#CDF22B] hover:text-[#16171B] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {selected.assetPath && (
                <div className="mt-5 rounded-sm bg-[#16171B] border border-white/10 p-3 flex items-center justify-center max-h-52 overflow-hidden">
                  <SafeImage
                    src={selected.assetPath}
                    alt={`${selected.name} official graphic`}
                    className="max-h-44 w-auto object-contain"
                  />
                </div>
              )}

              <p className="mt-5 text-sm lg:text-base text-white/90 leading-relaxed">
                {selected.description}
              </p>

              <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono-tabular text-white/60">
                <span>
                  {selected.status === 'verified'
                    ? 'Status: Verified Blueprint Programme'
                    : 'Status: Blueprint Programme · Operational Brief Pending'}
                </span>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="text-[#CDF22B] font-semibold uppercase tracking-wider hover:underline cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
