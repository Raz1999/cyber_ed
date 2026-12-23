import { Outcome, Scenario } from '../types/scenario';

export const ROUND_SIZE = 5;

/** Small deterministic generator, so that a seed always gives the same order. */
export function seededRandom(seed: string): () => number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle<T>(items: T[], random: () => number = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const isGenuine = (s: Scenario) => s.type === 'verdict' && !s.isScam;

/** New scenarios first (in their written order), then the ones that went less well. */
export function chapterRound(
  scenarios: Scenario[],
  results: Record<string, Outcome>,
  random: () => number = Math.random
): Scenario[] {
  const unseen = scenarios.filter(s => !results[s.id]);
  const rank: Record<Outcome, number> = { missed: 0, second: 1, first: 2 };
  const seen = shuffle(scenarios.filter(s => results[s.id]), random).sort(
    (a, b) => rank[results[a.id]] - rank[results[b.id]]
  );
  return [...unseen, ...seen].slice(0, ROUND_SIZE);
}

/**
 * A mixed round that is fixed for the day. Up to two scenarios that were missed
 * before return, and at least one message is always genuine, so that
 * "everything is a scam" is never a winning strategy.
 */
export function dailyRound(scenarios: Scenario[], review: string[], day: string): Scenario[] {
  const random = seededRandom(day);
  const mixed = shuffle(scenarios, random);
  const again = mixed.filter(s => review.includes(s.id)).slice(0, 2);
  const rest = mixed.filter(s => !again.includes(s));
  const round = [...again, ...rest].slice(0, ROUND_SIZE);
  if (!round.some(isGenuine)) {
    const genuine = rest.find(isGenuine);
    if (genuine) round[round.length - 1] = genuine;
  }
  return shuffle(round, random);
}
