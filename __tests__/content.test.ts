import { ALL_SCENARIOS, CHAPTERS } from '../src/data';
import { RULES } from '../src/data/rules';

// Guards the JSON content: a mistake in a new scenario fails here, not on a player's phone.

it('has unique ids', () => {
  expect(new Set(ALL_SCENARIOS.map(s => s.id)).size).toBe(ALL_SCENARIOS.length);
});

it('teaches every golden rule', () => {
  expect(new Set(ALL_SCENARIOS.map(s => s.rule))).toEqual(new Set(RULES.map(r => r.id)));
});

it.each(CHAPTERS.map(c => [c.id, c] as const))('%s mixes scams with genuine messages', (_, chapter) => {
  expect(chapter.scenarios.length).toBeGreaterThanOrEqual(5);
  expect(chapter.scenarios.some(s => s.type === 'verdict' && !s.isScam)).toBe(true);
});

it.each(ALL_SCENARIOS.map(s => [s.id, s] as const))('%s is complete', (_, s) => {
  expect(s.title && s.tip).toBeTruthy();
  expect(RULES.some(r => r.id === s.rule)).toBe(true);
  if (s.type === 'choice') {
    expect(s.situation && s.task).toBeTruthy();
    expect(s.options).toHaveLength(3);
    expect(s.options.filter(o => o.isCorrect)).toHaveLength(1);
    expect(s.options.every(o => o.text && o.feedback)).toBe(true);
    return;
  }
  expect(['spot', 'verdict']).toContain(s.type);
  const channels = ['sms', 'whatsapp', 'email', 'web', 'social', 'call'];
  expect(channels).toContain(s.message.channel);
  expect(s.message.parts.length).toBeGreaterThanOrEqual(2);
  const flags = [s.message.senderFlag, ...s.message.parts.map(p => p.flag)].filter(Boolean);
  if (s.type === 'spot') {
    expect(s.task && s.missed).toBeTruthy();
    expect(flags.length).toBeGreaterThan(0);
    expect(flags.length).toBeLessThan(s.message.parts.length + 1); // something must be harmless
  } else {
    expect(s.explanation).toBeTruthy();
    expect(flags.length > 0).toBe(s.isScam);
  }
});
