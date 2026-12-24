import { ALL_SCENARIOS, CHAPTERS, STAGES, stageScenarios } from '../src/data';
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

it.each(CHAPTERS.map(c => [c.id, c] as const))('%s builds up to a showdown', (_, chapter) => {
  for (const { id } of STAGES) {
    const { length } = stageScenarios(chapter, id);
    expect(length).toBeGreaterThanOrEqual(3);
    expect(length).toBeLessThanOrEqual(5);
  }
  expect(stageScenarios(chapter, 3).at(-1)!.type).toBe('dialog');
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
  if (s.type === 'sort') {
    expect(s.task && s.yes && s.no).toBeTruthy();
    expect(s.items).toHaveLength(6);
    expect(s.items.every(i => i.text && i.why)).toBe(true);
    expect(new Set(s.items.map(i => i.answer)).size).toBe(2);
    return;
  }
  if (s.type === 'dialog') {
    expect(s.caller && s.intro && s.ending).toBeTruthy();
    expect(s.steps.length).toBeGreaterThanOrEqual(3);
    for (const step of s.steps) {
      expect(step.says && step.tactic).toBeTruthy();
      expect(step.options).toHaveLength(3);
      expect(step.options.filter(o => o.isCorrect)).toHaveLength(1);
      expect(step.options.every(o => o.text && o.feedback)).toBe(true);
    }
    return;
  }
  expect(['spot', 'verdict']).toContain(s.type);
  const channels = ['sms', 'whatsapp', 'email', 'web', 'social', 'sign', 'call'];
  expect(channels).toContain(s.message.channel);
  expect(s.message.parts.length).toBeGreaterThanOrEqual(2);
  const flags = [s.message.senderFlag, ...s.message.parts.map(p => p.flag)].filter(Boolean);
  if (s.type === 'spot') {
    expect(s.hint).toBeTruthy();
    expect([2, 3, 4]).toContain(flags.length);
    expect(flags.length).toBeLessThan(s.message.parts.length + 1); // something must be harmless
  } else {
    expect(s.explanation).toBeTruthy();
    expect(flags.length > 0).toBe(s.isScam);
  }
});
