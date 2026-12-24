import { migrate, useGameStore } from '../src/store/gameStore';

const state = () => useGameStore.getState();
beforeEach(() => state().resetProgress());

it('awards points by how the answer went', () => {
  state().recordAnswer('a', 'first');
  state().recordAnswer('b', 'second');
  state().recordAnswer('c', 'missed');
  expect(state().points).toBe(150);
});

it('sends a miss to review until it is answered correctly, without losing progress', () => {
  state().recordAnswer('a', 'first');
  state().recordAnswer('a', 'missed');
  expect(state().review).toEqual(['a']);
  expect(state().results.a).toBe('first');
  state().recordAnswer('a', 'second');
  expect(state().review).toEqual([]);
});

it('counts a daily practice once per day', () => {
  state().completeDaily('2026-03-01');
  state().completeDaily('2026-03-01');
  state().completeDaily('2026-03-02');
  expect(state().streak).toBe(2);
});

it('keeps the original certificate date', () => {
  state().earnCertificate('2026-03-01');
  state().earnCertificate('2026-04-01');
  expect(state().certificateDate).toBe('2026-03-01');
});

it('reset clears progress but keeps name and text size', () => {
  state().start(' רות ');
  state().setTextScale(1.4);
  state().recordAnswer('a', 'first');
  state().resetProgress();
  expect(state()).toMatchObject({ points: 0, results: {}, playerName: 'רות', textScale: 1.4, hasStarted: true });
});

it('migrates progress saved by version 1 of the app', () => {
  const old = { cyberPoints: 250, completedLevelIds: [1, 2], playerName: 'דוד' };
  expect(migrate(old, 0)).toMatchObject({
    points: 250, results: { 'scenario-1': 'second', 'scenario-2': 'second' }, playerName: 'דוד', hasStarted: true,
  });
});
