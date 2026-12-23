import { betterOutcome, currentStreak, dayKey, nextStreak, rankFor, RANKS } from '../src/game/progress';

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
