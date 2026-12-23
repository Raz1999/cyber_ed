import { ALL_SCENARIOS, CHAPTERS } from '../src/data';
import { chapterRound, dailyRound, ROUND_SIZE } from '../src/game/rounds';
import { Outcome } from '../src/types/scenario';

const days = Array.from({ length: 200 }, (_, i) => `day-${i}`);

describe('dailyRound', () => {
  it('has five different scenarios, at least one of them genuine', () => {
    for (const day of days) {
      const round = dailyRound(ALL_SCENARIOS, [], day);
      expect(new Set(round.map(s => s.id)).size).toBe(ROUND_SIZE);
      expect(round.some(s => s.type === 'verdict' && !s.isScam)).toBe(true);
    }
  });
  it('is fixed within a day and changes between days', () => {
    const ids = (day: string) => dailyRound(ALL_SCENARIOS, [], day).map(s => s.id).join();
    expect(ids('a')).toBe(ids('a'));
    expect(new Set(days.map(ids)).size).toBeGreaterThan(190);
  });
  it('brings back missed scenarios', () => {
    for (const day of days) {
      const ids = dailyRound(ALL_SCENARIOS, ['romance', 'scenario-2'], day).map(s => s.id);
      expect(ids).toEqual(expect.arrayContaining(['romance', 'scenario-2']));
    }
  });
});

describe('chapterRound', () => {
  const { scenarios } = CHAPTERS[0];
  it('starts with new scenarios in order', () => {
    expect(chapterRound(scenarios, {})).toEqual(scenarios.slice(0, 5));
  });
  it('then fills up with the ones that went badly', () => {
    const results: Record<string, Outcome> = {};
    scenarios.slice(0, 5).forEach(s => (results[s.id] = 'first'));
    results[scenarios[3].id] = 'missed';
    const round = chapterRound(scenarios, results);
    expect(round.slice(0, 3)).toEqual(scenarios.slice(5));
    expect(round[3]).toBe(scenarios[3]);
  });
});
