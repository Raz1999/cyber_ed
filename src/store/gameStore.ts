import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Outcome } from '../types/scenario';
import { nextStreak, POINTS, betterOutcome } from '../game/progress';

export type TextScale = 1 | 1.2 | 1.4;

interface Progress {
  points: number;
  /** Best outcome per scenario id. */
  results: Record<string, Outcome>;
  /** Scenarios missed last time; daily practice brings them back. */
  review: string[];
  streak: number;
  lastDaily: string | null;
  certificateDate: string | null;
}

interface GameState extends Progress {
  playerName: string;
  textScale: TextScale;
  hasStarted: boolean;
  sound: boolean;
  start: (name: string) => void;
  setPlayerName: (name: string) => void;
  setSound: (on: boolean) => void;
  setTextScale: (scale: TextScale) => void;
  recordAnswer: (scenarioId: string, outcome: Outcome) => void;
  completeDaily: (today: string) => void;
  earnCertificate: (today: string) => void;
  resetProgress: () => void;
}

const EMPTY: Progress = {
  points: 0,
  results: {},
  review: [],
  streak: 0,
  lastDaily: null,
  certificateDate: null,
};

/** Carries over progress saved by the first version of the app (15 numbered levels). */
export function migrate(saved: any, version: number): any {
  if (version >= 1 || !saved) return saved;
  const ids: number[] = saved.completedLevelIds ?? [];
  return {
    ...EMPTY,
    points: saved.cyberPoints ?? 0,
    results: Object.fromEntries(ids.map(id => [`scenario-${id}`, 'second'])),
    playerName: saved.playerName ?? '',
    textScale: 1,
    hasStarted: saved.playerName != null,
  };
}

export const useGameStore = create<GameState>()(
  persist(
    set => ({
      ...EMPTY,
      playerName: '',
      textScale: 1,
      hasStarted: false,
      sound: true,

      start: name => set({ hasStarted: true, playerName: name.trim() }),
      setPlayerName: name => set({ playerName: name }),
      setSound: sound => set({ sound }),
      setTextScale: textScale => set({ textScale }),

      recordAnswer: (id, outcome) =>
        set(s => ({
          points: s.points + POINTS[outcome],
          results: { ...s.results, [id]: betterOutcome(s.results[id], outcome) },
          review:
            outcome === 'missed'
              ? [...s.review.filter(r => r !== id), id]
              : s.review.filter(r => r !== id),
        })),

      completeDaily: today =>
        set(s => ({ streak: nextStreak(s.streak, s.lastDaily, today), lastDaily: today })),

      earnCertificate: today => set(s => ({ certificateDate: s.certificateDate ?? today })),

      resetProgress: () => set(EMPTY),
    }),
    {
      name: 'cyber-ed-progress',
      version: 1,
      migrate,
      storage: createJSONStorage(() => localStorage),
    }
  )
);
