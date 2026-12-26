import type { SlideMeta } from '../data/presentationData';

export type PresentationCommand =
  | { type: 'next' }
  | { type: 'prev' }
  | { type: 'first' }
  | { type: 'last' }
  | { type: 'toggleFullscreen' }
  | { type: 'toggleNotes' }
  | { type: 'toggleOverview' }
  | { type: 'escape' }
  | null;

export interface KeyboardInputState {
  key: string;
  code?: string;
  shiftKey?: boolean;
  ctrlKey?: boolean;
  metaKey?: boolean;
  altKey?: boolean;
  targetTagName?: string;
  isContentEditable?: boolean;
  hasOpenModal?: boolean;
}

export function clampSlideIndex(index: number, totalSlides: number): number {
  if (totalSlides <= 0) return 0;
  return Math.max(0, Math.min(totalSlides - 1, index));
}

export function getNextSlideIndex(current: number, totalSlides: number): number {
  return clampSlideIndex(current + 1, totalSlides);
}

export function getPrevSlideIndex(current: number, totalSlides: number): number {
  return clampSlideIndex(current - 1, totalSlides);
}

export function resolveKeyboardCommand(input: KeyboardInputState): PresentationCommand {
  if (input.ctrlKey || input.metaKey || input.altKey) {
    return null;
  }

  const tag = (input.targetTagName || '').toUpperCase();
  if (input.isContentEditable || tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
    return null;
  }

  if (input.key === 'Escape') {
    return { type: 'escape' };
  }

  if (input.hasOpenModal) {
    return null;
  }

  if (input.key === ' ' || input.code === 'Space') {
    return input.shiftKey ? { type: 'prev' } : { type: 'next' };
  }

  if (input.key === 'ArrowRight' || input.key === 'PageDown') {
    return { type: 'next' };
  }

  if (input.key === 'ArrowLeft' || input.key === 'PageUp') {
    return { type: 'prev' };
  }

  if (input.key === 'Home') {
    return { type: 'first' };
  }

  if (input.key === 'End') {
    return { type: 'last' };
  }

  const lower = input.key.toLowerCase();
  if (lower === 'f') {
    return { type: 'toggleFullscreen' };
  }
  if (lower === 'n') {
    return { type: 'toggleNotes' };
  }
  if (lower === 'g') {
    return { type: 'toggleOverview' };
  }

  return null;
}

export function formatTimer(totalSeconds: number): string {
  const isNegative = totalSeconds < 0;
  const absSeconds = Math.abs(Math.floor(totalSeconds));
  const mins = Math.floor(absSeconds / 60);
  const secs = absSeconds % 60;
  const formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  return isNegative ? `-${formatted}` : formatted;
}

export type TimerPhase = 'on-track' | 'warning' | 'overtime';

export function getTimerPhase(remainingSeconds: number): TimerPhase {
  if (remainingSeconds <= 0) return 'overtime';
  if (remainingSeconds <= 60) return 'warning';
  return 'on-track';
}

export function getTotalSpeakingSeconds(slides: SlideMeta[]): number {
  return slides.reduce((sum, slide) => sum + slide.durationSeconds, 0);
}

export function getSlideTimeBudgetWindow(
  slides: SlideMeta[],
  index: number
): { startLabel: string; endLabel: string; durationLabel: string } {
  const clamped = clampSlideIndex(index, slides.length);
  let start = 0;
  for (let i = 0; i < clamped; i++) {
    start += slides[i].durationSeconds;
  }
  const duration = slides[clamped]?.durationSeconds ?? 0;
  const end = start + duration;
  return {
    startLabel: formatTimer(start),
    endLabel: formatTimer(end),
    durationLabel: `${duration}s`,
  };
}
