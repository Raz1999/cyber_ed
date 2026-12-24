import { Outcome, Scenario } from '../types/scenario';

export const POINTS: Record<Outcome, number> = { first: 100, second: 50, missed: 0 };

const ORDER: Outcome[] = ['missed', 'second', 'first'];

export function betterOutcome(a: Outcome | undefined, b: Outcome): Outcome {
  return a && ORDER.indexOf(a) > ORDER.indexOf(b) ? a : b;
}

export const RANKS = [
  { from: 0, name: 'מתמחים' },
  { from: 500, name: 'חוקרים' },
  { from: 1500, name: 'בלשים' },
  { from: 3000, name: 'בלשים בכירים' },
  { from: 5000, name: 'אגדה בשכונה' },
];

export function rankFor(points: number) {
  const index = RANKS.reduce((best, r, i) => (points >= r.from ? i : best), 0);
  const next = RANKS[index + 1];
  return {
    name: RANKS[index].name,
    next: next ? { name: next.name, missing: next.from - points } : null,
    ratio: next ? (points - RANKS[index].from) / (next.from - RANKS[index].from) : 1,
  };
}

/** Local calendar day as YYYY-MM-DD. */
export function dayKey(date = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function dayBefore(key: string): string {
  const [y, m, d] = key.split('-').map(Number);
  return dayKey(new Date(y, m - 1, d - 1));
}

export function nextStreak(streak: number, last: string | null, today: string): number {
  if (last === today) return streak;
  return last === dayBefore(today) ? streak + 1 : 1;
}

/** The streak to show: zero once a whole day was skipped. */
export function currentStreak(streak: number, last: string | null, today: string): number {
  return last === today || last === dayBefore(today) ? streak : 0;
}

export const isLearned = (results: Record<string, Outcome>, id: string) =>
  results[id] === 'first' || results[id] === 'second';

export const countLearned = (results: Record<string, Outcome>, scenarios: Scenario[]) =>
  scenarios.filter(s => isLearned(results, s.id)).length;

/** 0 while the stage is unfinished, then 1 to 3. Three stars: no mistakes anywhere. */
export function starsFor(results: Record<string, Outcome>, scenarios: Scenario[]): 0 | 1 | 2 | 3 {
  const outcomes = scenarios.map(s => results[s.id]);
  if (outcomes.some(o => !o)) return 0;
  if (outcomes.every(o => o === 'first')) return 3;
  return outcomes.includes('missed') ? 1 : 2;
}

/** How a question went, by number of mistakes. */
export const outcomeFor = (mistakes: number, allowed: number): Outcome =>
  mistakes === 0 ? 'first' : mistakes <= allowed ? 'second' : 'missed';

/** Length of the current run of flawless answers. */
export function comboOf(outcomes: Outcome[]): number {
  let n = 0;
  while (n < outcomes.length && outcomes[outcomes.length - 1 - n] === 'first') n++;
  return n;
}
