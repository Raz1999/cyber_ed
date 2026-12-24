import { betterOutcome, comboOf, currentStreak, dayKey, nextStreak, outcomeFor, rankFor, RANKS, starsFor } from '../src/game/progress';
import { CHAPTERS, isStageOpen, nextStage, stageScenarios } from '../src/data';
import { Outcome } from '../src/types/scenario';

describe('streak', () => {
  it('grows on consecutive days, also across months and years', () => {
    expect(nextStreak(3, '2026-02-28', '2026-03-01')).toBe(4);
    expect(nextStreak(3, '2026-12-31', '2027-01-01')).toBe(4);
  });
  it('does not grow twice on the same day', () => expect(nextStreak(3, '2026-03-01', '2026-03-01')).toBe(3));
  it('restarts after a skipped day', () => expect(nextStreak(3, '2026-03-01', '2026-03-03')).toBe(1));
  it('starts at one', () => expect(nextStreak(0, null, '2026-03-01')).toBe(1));
  it('shows zero only once a whole day was skipped', () => {
    expect(currentStreak(3, '2026-03-01', '2026-03-02')).toBe(3);
    expect(currentStreak(3, '2026-03-01', '2026-03-03')).toBe(0);
  });
});

it('uses the local calendar day', () => expect(dayKey(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05'));

it('keeps the better outcome', () => {
  expect(betterOutcome('first', 'missed')).toBe('first');
  expect(betterOutcome('missed', 'second')).toBe('second');
  expect(betterOutcome(undefined, 'missed')).toBe('missed');
});

it('ranks by points', () => {
  expect(rankFor(0).name).toBe(RANKS[0].name);
  expect(rankFor(499).next).toEqual({ name: RANKS[1].name, missing: 1 });
  expect(rankFor(500).name).toBe(RANKS[1].name);
  expect(rankFor(999999)).toMatchObject({ next: null, ratio: 1 });
});

it('grades by mistakes', () => {
  expect([0, 1, 2, 3].map(n => outcomeFor(n, 2))).toEqual(['first', 'second', 'second', 'missed']);
});

it('counts the current run of flawless answers', () => {
  expect(comboOf(['first', 'second', 'first', 'first'])).toBe(2);
  expect(comboOf(['first', 'missed'])).toBe(0);
});

describe('stages', () => {
  const [chapter] = CHAPTERS;
  const stage1 = stageScenarios(chapter, 1);
  const all = (o: Outcome) => Object.fromEntries(stage1.map(s => [s.id, o]));

  it('gives stars only for a finished stage', () => {
    expect(starsFor({ [stage1[0].id]: 'first' }, stage1)).toBe(0);
    expect(starsFor(all('first'), stage1)).toBe(3);
    expect(starsFor(all('second'), stage1)).toBe(2);
    expect(starsFor({ ...all('first'), [stage1[0].id]: 'missed' }, stage1)).toBe(1);
  });
  it('opens the next stage once the previous one was played, even with mistakes', () => {
    expect(isStageOpen({}, chapter, 1)).toBe(true);
    expect(isStageOpen({}, chapter, 2)).toBe(false);
    expect(isStageOpen(all('missed'), chapter, 2)).toBe(true);
  });
  it('recommends every warm-up before harder stages, and nothing at the end', () => {
    expect(nextStage({})?.key).toBe('messages-1');
    expect(nextStage(all('first'))?.key).toBe('phone-1');
    const everything = Object.fromEntries(CHAPTERS.flatMap(c => c.scenarios).map(s => [s.id, 'first']));
    expect(nextStage(everything)).toBeNull();
  });
});
