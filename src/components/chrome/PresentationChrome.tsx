import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  LayoutGrid,
  FileText,
} from 'lucide-react';
import type { SlideMeta } from '../../data/presentationData';
import { formatTimer } from '../../utils/presentation';

interface PresentationChromeProps {
  slides: SlideMeta[];
  currentIndex: number;
  isFullscreen: boolean;
  isNotesOpen: boolean;
  isOverviewOpen: boolean;
  timerRunning: boolean;
  remainingSeconds: number;
  onPrev: () => void;
  onNext: () => void;
  onGoTo: (index: number) => void;
  onToggleFullscreen: () => void;
  onToggleNotes: () => void;
  onToggleOverview: () => void;
}

export const PresentationChrome: React.FC<PresentationChromeProps> = ({
  slides,
  currentIndex,
  isFullscreen,
  isNotesOpen,
  isOverviewOpen,
  timerRunning,
  remainingSeconds,
  onPrev,
  onNext,
  onGoTo,
  onToggleFullscreen,
  onToggleNotes,
  onToggleOverview,
}) => {
  const currentSlide = slides[currentIndex];
  const progressPercent = ((currentIndex + 1) / slides.length) * 100;

  return (
    <>
      {/* Top Hairline Progress Indicator */}
      <div
        className="fixed top-0 left-0 right-0 h-[3px] bg-black/25 z-40 pointer-events-none"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={slides.length}
        aria-valuenow={currentIndex + 1}
        aria-label="Presentation progress"
      >
        <div
          className="h-full bg-[#CDF22B] transition-all duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Bottom Minimal Presenter & Audience Control Dock */}
      <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-[1360px] pointer-events-none">
        <div className="pointer-events-auto bg-[#16171B]/92 backdrop-blur-md border border-white/15 rounded-md px-4 py-2 flex items-center justify-between gap-4 shadow-xl text-white">
          {/* Left: Slide Number & Title */}
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-mono-tabular text-xs font-bold text-[#CDF22B] whitespace-nowrap">
              {currentSlide.number} / {String(slides.length).padStart(2, '0')}
            </span>
            <span className="h-3.5 w-px bg-white/20 hidden sm:inline-block" aria-hidden="true" />
            <span className="text-xs font-medium text-white/85 truncate hidden sm:inline-block">
              {currentSlide.shortTitle}
            </span>
          </div>

          {/* Center: Interactive Slide Segment Rail */}
          <nav
            aria-label="Slide navigation indicators"
            className="hidden md:flex items-center gap-1.5"
          >
            {slides.map((slide, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={(e) => {
                    e.currentTarget.blur();
                    onGoTo(idx);
                  }}
                  aria-label={`Go to slide ${slide.number}: ${slide.shortTitle}`}
                  aria-current={isActive ? 'step' : undefined}
                  title={`${slide.number}. ${slide.shortTitle}`}
                  className="py-2 px-0.5 cursor-pointer group"
                >
                  <span
                    className={`block h-1.5 rounded-sm transition-all duration-200 ${
                      isActive
                        ? 'w-7 bg-[#CDF22B]'
                        : 'w-3.5 bg-white/25 group-hover:bg-white/60'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right: Controls */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={(e) => {
                e.currentTarget.blur();
                onPrev();
              }}
              disabled={currentIndex === 0}
              aria-label="Previous slide"
              title="Previous slide (Left Arrow)"
              className="p-2 rounded-sm text-white/85 hover:text-[#16171B] hover:bg-[#CDF22B] disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-white/85 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.currentTarget.blur();
                onNext();
              }}
              disabled={currentIndex === slides.length - 1}
              aria-label="Next slide"
              title="Next slide (Space or Right Arrow)"
              className="p-2 rounded-sm text-white/85 hover:text-[#16171B] hover:bg-[#CDF22B] disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-white/85 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <span className="h-4 w-px bg-white/15 mx-1" aria-hidden="true" />

            <button
              type="button"
              onClick={(e) => {
                e.currentTarget.blur();
                onToggleOverview();
              }}
              aria-label="Toggle slide overview grid"
              aria-expanded={isOverviewOpen}
              title="Slide Overview (G)"
              className={`px-2.5 py-1.5 rounded-sm text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                isOverviewOpen
                  ? 'bg-[#CDF22B] text-[#16171B]'
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden lg:inline">Slides</span>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.currentTarget.blur();
                onToggleNotes();
              }}
              aria-label="Toggle speaker notes and timer"
              aria-expanded={isNotesOpen}
              title="Speaker Notes & 7-Min Timer (N)"
              className={`px-2.5 py-1.5 rounded-sm text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                isNotesOpen
                  ? 'bg-[#CDF22B] text-[#16171B]'
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden lg:inline">Notes</span>
              {timerRunning && (
                <span className="font-mono-tabular text-[11px] font-bold">
                  {formatTimer(remainingSeconds)}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.currentTarget.blur();
                onToggleFullscreen();
              }}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              title="Toggle Fullscreen (F)"
              className="p-2 rounded-sm text-white/85 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
