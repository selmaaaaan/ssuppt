import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SLIDES } from './data/presentationData';
import {
  clampSlideIndex,
  getNextSlideIndex,
  getPrevSlideIndex,
  getTotalSpeakingSeconds,
  resolveKeyboardCommand,
} from './utils/presentation';
import { Slide01Identity } from './components/slides/Slide01Identity';
import { Slide02Vision } from './components/slides/Slide02Vision';
import { Slide04Ecosystem } from './components/slides/Slide04Ecosystem';
import { Slide05Recognition } from './components/slides/Slide05Recognition';
import { Slide06Manjadi } from './components/slides/Slide06Manjadi';
import { Slide07Synapse } from './components/slides/Slide07Synapse';
import { Slide08RoadAhead } from './components/slides/Slide08RoadAhead';
import { PresentationChrome } from './components/chrome/PresentationChrome';
import { PresenterNotesDrawer } from './components/chrome/PresenterNotesDrawer';
import { SlideOverviewModal } from './components/chrome/SlideOverviewModal';

const TOTAL_KEYNOTE_SECONDS = getTotalSpeakingSeconds(SLIDES);

export default function App() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isNotesOpen, setIsNotesOpen] = useState<boolean>(false);
  const [isOverviewOpen, setIsOverviewOpen] = useState<boolean>(false);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(TOTAL_KEYNOTE_SECONDS);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);

  const lastWheelAtRef = useRef<number>(0);
  const touchStartYRef = useRef<number | null>(null);

  const goToSlide = useCallback(
    (targetIndex: number) => {
      setCurrentIndex((prev) => {
        const clamped = clampSlideIndex(targetIndex, SLIDES.length);
        if (clamped !== prev) {
          setDirection(clamped > prev ? 1 : -1);
        }
        return clamped;
      });
    },
    []
  );

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => {
      const next = getNextSlideIndex(prev, SLIDES.length);
      if (next !== prev) setDirection(1);
      return next;
    });
  }, []);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => {
      const previous = getPrevSlideIndex(prev, SLIDES.length);
      if (previous !== prev) setDirection(-1);
      return previous;
    });
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial in restricted iframe contexts
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // 7-Minute Presenter Timer Tick
  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setRemainingSeconds((prev) => prev - 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  // Global Keyboard Presentation Controls (Space, Arrow Keys, Home/End, F, N, G, Escape)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const hasDialog = Boolean(document.querySelector('[role="dialog"]'));
      const command = resolveKeyboardCommand({
        key: e.key,
        code: e.code,
        shiftKey: e.shiftKey,
        ctrlKey: e.ctrlKey,
        metaKey: e.metaKey,
        altKey: e.altKey,
        targetTagName: target?.tagName,
        isContentEditable: target?.isContentEditable,
        hasOpenModal: isOverviewOpen || hasDialog,
      });

      if (!command) return;

      if (e.key === ' ' || e.code === 'Space' || e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
      }

      switch (command.type) {
        case 'next':
          goNext();
          break;
        case 'prev':
          goPrev();
          break;
        case 'first':
          goToSlide(0);
          break;
        case 'last':
          goToSlide(SLIDES.length - 1);
          break;
        case 'toggleFullscreen':
          toggleFullscreen();
          break;
        case 'toggleNotes':
          setIsNotesOpen((prev) => !prev);
          break;
        case 'toggleOverview':
          setIsOverviewOpen((prev) => !prev);
          break;
        case 'escape':
          if (isOverviewOpen) {
            setIsOverviewOpen(false);
          } else if (isNotesOpen) {
            setIsNotesOpen(false);
          } else if (document.fullscreenElement) {
            document.exitFullscreen().catch(() => {});
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev, goToSlide, isNotesOpen, isOverviewOpen, toggleFullscreen]);

  // Smooth Wheel-to-Slide Navigation (respects open drawers/modals)
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (isOverviewOpen || isNotesOpen || document.querySelector('[role="dialog"]')) {
        return;
      }
      const now = Date.now();
      if (now - lastWheelAtRef.current < 650) return;
      if (Math.abs(e.deltaY) < 42) return;

      lastWheelAtRef.current = now;
      if (e.deltaY > 0) {
        goNext();
      } else {
        goPrev();
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [goNext, goPrev, isNotesOpen, isOverviewOpen]);

  // Touch Swipe Navigation for Projectors / Tablets
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartYRef.current = e.touches[0]?.clientY ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartYRef.current === null || isOverviewOpen || isNotesOpen) return;
    const endY = e.changedTouches[0]?.clientY ?? touchStartYRef.current;
    const delta = touchStartYRef.current - endY;
    touchStartYRef.current = null;
    if (Math.abs(delta) > 55) {
      if (delta > 0) goNext();
      else goPrev();
    }
  };

  const renderSlide = () => {
    switch (currentIndex) {
      case 0:
        return <Slide01Identity onNext={goNext} />;
      case 1:
        return <Slide02Vision />;
      case 2:
        return <Slide04Ecosystem />;
      case 3:
        return <Slide05Recognition />;
      case 4:
        return <Slide06Manjadi />;
      case 5:
        return <Slide07Synapse />;
      case 6:
        return <Slide08RoadAhead onRestart={() => goToSlide(0)} />;
      default:
        return <Slide01Identity onNext={goNext} />;
    }
  };

  return (
    <main
      className="relative w-screen h-screen overflow-hidden bg-[#16171B]"
      data-slide-index={currentIndex + 1}
      data-slide-id={SLIDES[currentIndex].id}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={SLIDES[currentIndex].id}
          custom={direction}
          initial={{ opacity: 0, x: direction >= 0 ? 36 : -36 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction >= 0 ? -36 : 36 }}
          transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-full"
        >
          {renderSlide()}
        </motion.div>
      </AnimatePresence>

      <PresentationChrome
        slides={SLIDES}
        currentIndex={currentIndex}
        isFullscreen={isFullscreen}
        isNotesOpen={isNotesOpen}
        isOverviewOpen={isOverviewOpen}
        timerRunning={timerRunning}
        remainingSeconds={remainingSeconds}
        onPrev={goPrev}
        onNext={goNext}
        onGoTo={goToSlide}
        onToggleFullscreen={toggleFullscreen}
        onToggleNotes={() => setIsNotesOpen((prev) => !prev)}
        onToggleOverview={() => setIsOverviewOpen((prev) => !prev)}
      />

      <PresenterNotesDrawer
        isOpen={isNotesOpen}
        slides={SLIDES}
        currentIndex={currentIndex}
        remainingSeconds={remainingSeconds}
        totalSeconds={TOTAL_KEYNOTE_SECONDS}
        timerRunning={timerRunning}
        onClose={() => setIsNotesOpen(false)}
        onToggleTimer={() => setTimerRunning((prev) => !prev)}
        onResetTimer={() => {
          setTimerRunning(false);
          setRemainingSeconds(TOTAL_KEYNOTE_SECONDS);
        }}
      />

      <SlideOverviewModal
        isOpen={isOverviewOpen}
        slides={SLIDES}
        currentIndex={currentIndex}
        onSelectSlide={goToSlide}
        onClose={() => setIsOverviewOpen(false)}
      />
    </main>
  );
}
