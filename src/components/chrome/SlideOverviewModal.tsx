import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import type { SlideMeta } from '../../data/presentationData';
import { getSlideTimeBudgetWindow } from '../../utils/presentation';

interface SlideOverviewModalProps {
  isOpen: boolean;
  slides: SlideMeta[];
  currentIndex: number;
  onSelectSlide: (index: number) => void;
  onClose: () => void;
}

export const SlideOverviewModal: React.FC<SlideOverviewModalProps> = ({
  isOpen,
  slides,
  currentIndex,
  onSelectSlide,
  onClose,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#16171B]/95 backdrop-blur-md p-8 lg:p-14 flex flex-col justify-between overflow-y-auto"
          onClick={onClose}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`All ${slides.length} presentation slides overview`}
            className="max-w-[1360px] w-full mx-auto my-auto space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/15 pb-4">
              <div>
                <span className="text-xs font-mono-tabular uppercase tracking-[0.18em] text-[#CDF22B] block">
                  Shamsul Huda Students&apos; Union · 2026–27
                </span>
                <h2 className="font-display font-extrabold uppercase text-3xl lg:text-4xl text-white">
                  Keynote Slide Index ({String(slides.length).padStart(2, '0')} Slides · 7:00)
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close slide overview"
                className="p-2.5 rounded-sm bg-white/10 text-white hover:bg-[#CDF22B] hover:text-[#16171B] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {slides.map((slide, idx) => {
                const isCurrent = idx === currentIndex;
                const budget = getSlideTimeBudgetWindow(slides, idx);
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => {
                      onSelectSlide(idx);
                      onClose();
                    }}
                    className={`text-left rounded-md p-5 border transition-colors cursor-pointer flex flex-col justify-between min-h-[160px] ${
                      isCurrent
                        ? 'bg-[#1E45FB] border-[#CDF22B] text-white'
                        : 'bg-[#202227] border-white/15 text-white hover:border-[#CDF22B]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-mono-tabular">
                      <span className="text-[#CDF22B] font-bold">{slide.number}</span>
                      <span className="text-white/60">
                        {budget.startLabel}–{budget.endLabel}
                      </span>
                    </div>

                    <div className="mt-4">
                      <span className="text-[11px] uppercase tracking-wider text-white/60 block">
                        {slide.sectionLabel}
                      </span>
                      <h3 className="font-display font-bold uppercase text-2xl leading-tight mt-0.5">
                        {slide.shortTitle}
                      </h3>
                      <p className="text-xs text-white/75 mt-1.5 line-clamp-2">
                        {slide.headline}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
