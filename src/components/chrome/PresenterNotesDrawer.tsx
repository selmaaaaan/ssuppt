import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, Pause, RotateCcw, Clock } from 'lucide-react';
import type { SlideMeta } from '../../data/presentationData';
import {
  formatTimer,
  getSlideTimeBudgetWindow,
  getTimerPhase,
} from '../../utils/presentation';

interface PresenterNotesDrawerProps {
  isOpen: boolean;
  slides: SlideMeta[];
  currentIndex: number;
  remainingSeconds: number;
  totalSeconds: number;
  timerRunning: boolean;
  onClose: () => void;
  onToggleTimer: () => void;
  onResetTimer: () => void;
}

export const PresenterNotesDrawer: React.FC<PresenterNotesDrawerProps> = ({
  isOpen,
  slides,
  currentIndex,
  remainingSeconds,
  totalSeconds,
  timerRunning,
  onClose,
  onToggleTimer,
  onResetTimer,
}) => {
  const slide = slides[currentIndex];
  const nextSlide = slides[currentIndex + 1];
  const windowInfo = getSlideTimeBudgetWindow(slides, currentIndex);
  const phase = getTimerPhase(remainingSeconds);
  const elapsedSeconds = totalSeconds - remainingSeconds;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          aria-label="Presenter notes and 7-minute timer"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-[#16171B] border-l border-white/15 text-white shadow-2xl flex flex-col justify-between p-6 overflow-y-auto"
        >
          <div className="space-y-6">
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-white/15 pb-4">
              <div>
                <span className="text-[11px] font-mono-tabular uppercase tracking-[0.16em] text-[#CDF22B] block">
                  Presenter Console
                </span>
                <h3 className="font-display font-bold uppercase text-2xl tracking-tight">
                  Speaker Notes &amp; Pacing
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close speaker notes"
                className="p-2 rounded-sm bg-white/10 hover:bg-[#CDF22B] hover:text-[#16171B] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 7-Minute Keynote Timer */}
            <div className="bg-[#202227] border border-white/15 rounded-md p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono-tabular uppercase tracking-wider text-white/70 inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#CDF22B]" aria-hidden="true" />
                  <span>Keynote Timer (7:00 Target)</span>
                </span>
                <span
                  className={`text-[11px] font-mono-tabular uppercase font-semibold ${
                    phase === 'overtime'
                      ? 'text-rose-400'
                      : phase === 'warning'
                      ? 'text-amber-300'
                      : 'text-[#CDF22B]'
                  }`}
                >
                  {phase === 'overtime'
                    ? 'Overtime · Q&A Window'
                    : phase === 'warning'
                    ? 'Final Minute'
                    : 'On Pace'}
                </span>
              </div>

              <div className="flex items-baseline justify-between gap-4 my-2">
                <span className="font-mono-tabular text-4xl font-bold tracking-tight text-white">
                  {formatTimer(remainingSeconds)}
                </span>
                <span className="font-mono-tabular text-xs text-white/60">
                  Elapsed {formatTimer(elapsedSeconds)} / 07:00
                </span>
              </div>

              <div className="flex items-center gap-2 mt-3">
                <button
                  type="button"
                  onClick={onToggleTimer}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#CDF22B] text-[#16171B] font-bold text-xs uppercase tracking-wider py-2 px-3 rounded-sm hover:bg-white transition-colors cursor-pointer"
                >
                  {timerRunning ? (
                    <>
                      <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Pause Timer</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Start Timer</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={onResetTimer}
                  aria-label="Reset 7-minute timer"
                  className="inline-flex items-center justify-center gap-1.5 bg-white/10 text-white font-semibold text-xs uppercase tracking-wider py-2 px-3 rounded-sm hover:bg-white/20 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            {/* Active Slide Script */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-mono-tabular text-[#CDF22B]">
                <span>
                  SLIDE {slide.number} · {slide.shortTitle.toUpperCase()}
                </span>
                <span>
                  {windowInfo.startLabel}–{windowInfo.endLabel} ({windowInfo.durationLabel})
                </span>
              </div>

              <p className="text-sm leading-relaxed text-white/95 bg-[#202227] border border-white/10 rounded-md p-4">
                {slide.speakerNotes}
              </p>

              <div>
                <span className="text-[11px] font-mono-tabular uppercase tracking-wider text-white/60 block mb-2">
                  Key Talking Points
                </span>
                <ul className="space-y-1.5">
                  {slide.keyPoints.map((pt, idx) => (
                    <li
                      key={idx}
                      className="text-xs text-white/80 flex items-start gap-2 leading-relaxed"
                    >
                      <span className="font-mono-tabular text-[#CDF22B]">•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Footer: Up Next + Shortcuts */}
          <div className="pt-4 mt-6 border-t border-white/15 space-y-2 text-xs text-white/65">
            {nextSlide ? (
              <div>
                <span className="font-mono-tabular uppercase text-[10px] text-white/45 block">
                  Up Next
                </span>
                <span className="text-white/90 font-medium">
                  {nextSlide.number}. {nextSlide.shortTitle} — {nextSlide.headline}
                </span>
              </div>
            ) : (
              <div>
                <span className="font-mono-tabular uppercase text-[10px] text-[#CDF22B] block">
                  Final Slide
                </span>
                <span className="text-white/90 font-medium">
                  Ready for 3-Minute Evaluation Panel Q&amp;A
                </span>
              </div>
            )}
            <p className="font-mono-tabular text-[11px] text-white/45">
              Shortcuts: Space/Arrows Navigate · F Fullscreen · G Grid · N Notes
            </p>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};
