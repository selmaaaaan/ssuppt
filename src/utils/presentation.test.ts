import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampSlideIndex,
  getNextSlideIndex,
  getPrevSlideIndex,
  resolveKeyboardCommand,
  formatTimer,
  getTimerPhase,
  getTotalSpeakingSeconds,
  getSlideTimeBudgetWindow,
} from './presentation';
import { SLIDES, INITIATIVES, AWARDS, MANJADI_DATA, SYNAPSE_DATA } from '../data/presentationData';

test('presentation deck contains exactly 7 slides and excludes Learning Beyond Limits / Decennial / Mushaara / Human Library', () => {
  assert.equal(SLIDES.length, 7);
  const allTitles = SLIDES.map((s) => `${s.shortTitle} ${s.headline}`).join(' ').toLowerCase();
  assert.equal(allTitles.includes('decennial'), false);
  assert.equal(allTitles.includes('beyond limits'), false);
  assert.equal(allTitles.includes('musha'), false);
  assert.equal(allTitles.includes('human library'), false);
});

test('Slide 3 programme ecosystem has exactly 9 initiatives with Other Estate and Mappila Cast replacing Magazine and Language Election', () => {
  assert.equal(INITIATIVES.length, 9);
  const names = INITIATIVES.map((item) => item.name);
  assert.ok(names.includes('OTHER ESTATE'));
  assert.ok(names.includes('MAPPILA CAST'));
  assert.ok(names.includes('SYNAPSE'));
  assert.ok(names.includes('AL-HIDAYA'));
  assert.equal(names.includes('MAGAZINE'), false);
  assert.equal(names.includes('LANGUAGE ELECTION'), false);
  assert.equal(names.includes("MUSHA'RA"), false);
  assert.equal(names.includes('HUMAN LIBRARY'), false);
});

test('Slide 4 awards, Slide 5 Manjadi, and Slide 6 Synapse match verified data', () => {
  assert.equal(AWARDS.length, 4);
  assert.equal(MANJADI_DATA.highlights.length, 8);
  assert.equal(MANJADI_DATA.fee, '₹ 299');
  assert.equal(SYNAPSE_DATA.prizes.length, 3);
  assert.equal(SYNAPSE_DATA.prizes[0].amount, '₹4,001');
  assert.equal(SYNAPSE_DATA.prizes[1].amount, '₹3,001');
  assert.equal(SYNAPSE_DATA.prizes[2].amount, '₹2,001');
});

test('total speaking time budget equals 7 minutes (420 seconds)', () => {
  assert.equal(getTotalSpeakingSeconds(SLIDES), 420);
  const firstWindow = getSlideTimeBudgetWindow(SLIDES, 0);
  assert.equal(firstWindow.startLabel, '00:00');
  assert.equal(firstWindow.endLabel, '00:50');
  const lastWindow = getSlideTimeBudgetWindow(SLIDES, 6);
  assert.equal(lastWindow.endLabel, '07:00');
});

test('slide index navigation clamps within bounds', () => {
  assert.equal(clampSlideIndex(-3, 7), 0);
  assert.equal(clampSlideIndex(15, 7), 6);
  assert.equal(getNextSlideIndex(0, 7), 1);
  assert.equal(getNextSlideIndex(6, 7), 6);
  assert.equal(getPrevSlideIndex(0, 7), 0);
  assert.equal(getPrevSlideIndex(4, 7), 3);
});

test('keyboard command resolution handles presentation keys and ignores inputs/modifiers', () => {
  assert.deepEqual(resolveKeyboardCommand({ key: ' ', code: 'Space' }), { type: 'next' });
  assert.deepEqual(resolveKeyboardCommand({ key: ' ', code: 'Space', shiftKey: true }), { type: 'prev' });
  assert.deepEqual(resolveKeyboardCommand({ key: 'ArrowRight' }), { type: 'next' });
  assert.deepEqual(resolveKeyboardCommand({ key: 'ArrowLeft' }), { type: 'prev' });
  assert.deepEqual(resolveKeyboardCommand({ key: 'Home' }), { type: 'first' });
  assert.deepEqual(resolveKeyboardCommand({ key: 'End' }), { type: 'last' });
  assert.deepEqual(resolveKeyboardCommand({ key: 'f' }), { type: 'toggleFullscreen' });
  assert.deepEqual(resolveKeyboardCommand({ key: 'N' }), { type: 'toggleNotes' });
  assert.deepEqual(resolveKeyboardCommand({ key: 'g' }), { type: 'toggleOverview' });
  assert.deepEqual(resolveKeyboardCommand({ key: 'Escape' }), { type: 'escape' });

  assert.equal(resolveKeyboardCommand({ key: ' ', targetTagName: 'INPUT' }), null);
  assert.equal(resolveKeyboardCommand({ key: 'ArrowRight', metaKey: true }), null);
  assert.equal(resolveKeyboardCommand({ key: ' ', hasOpenModal: true }), null);
  assert.deepEqual(resolveKeyboardCommand({ key: 'Escape', hasOpenModal: true }), { type: 'escape' });
});

test('timer formatting and phase thresholds work accurately', () => {
  assert.equal(formatTimer(420), '07:00');
  assert.equal(formatTimer(59), '00:59');
  assert.equal(formatTimer(-12), '-00:12');
  assert.equal(getTimerPhase(120), 'on-track');
  assert.equal(getTimerPhase(45), 'warning');
  assert.equal(getTimerPhase(0), 'overtime');
});
