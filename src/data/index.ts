import { ChapterId, Scenario, Stage } from '../types/scenario';
import messages from './scenarios/messages.json';
import phone from './scenarios/phone.json';
import shopping from './scenarios/shopping.json';
import people from './scenarios/people.json';

export interface Chapter {
  id: ChapterId;
  title: string;
  subtitle: string;
  /** Feather icon name */
  icon: 'message-square' | 'phone-call' | 'shopping-bag' | 'users';
  /** Who the fox pretends to be in this chapter. */
  disguise: string;
  scenarios: Scenario[];
}

export const STAGES: { id: Stage; title: string }[] = [
  { id: 1, title: 'חימום' },
  { id: 2, title: 'חקירה' },
  { id: 3, title: 'עימות' },
];

// The JSON shape is verified in __tests__/content.test.ts.
export const CHAPTERS: Chapter[] = [
  {
    id: 'messages',
    title: 'הודעות ומיילים',
    subtitle: 'חבילות, חובות והחזרים שלא היו',
    icon: 'message-square',
    disguise: 'דוור',
    scenarios: messages as Scenario[],
  },
  {
    id: 'phone',
    title: 'שיחות טלפון',
    subtitle: '״מדברים מהבנק״. באמת?',
    icon: 'phone-call',
    disguise: 'פקיד בנק',
    scenarios: phone as Scenario[],
  },
  {
    id: 'shopping',
    title: 'קניות ברשת',
    subtitle: 'חנויות, מבצעים ומכירה מיד שנייה',
    icon: 'shopping-bag',
    disguise: 'מוכר',
    scenarios: shopping as Scenario[],
  },
  {
    id: 'people',
    title: 'משפחה, חברים וכסף',
    subtitle: 'כשמישהו מבקש עזרה, אהבה או השקעה',
    icon: 'users',
    disguise: 'חבר טוב',
    scenarios: people as Scenario[],
  },
];

export const ALL_SCENARIOS: Scenario[] = CHAPTERS.flatMap(c => c.scenarios);

export const stageScenarios = (chapter: Chapter, stage: Stage): Scenario[] =>
  chapter.scenarios.filter(s => s.stage === stage);

/** Finds the stage named in an address such as "phone-2". */
export function findStage(key: string): { chapter: Chapter; stage: Stage } | null {
  const [id, n] = key.split('-');
  const chapter = CHAPTERS.find(c => c.id === id);
  const stage = STAGES.find(s => String(s.id) === n)?.id;
  return chapter && stage ? { chapter, stage } : null;
}

/** The first stage that was not played yet, following the order of the chapters. */
export function nextStage(results: Record<string, unknown>) {
  for (const stage of STAGES) {
    for (const chapter of CHAPTERS) {
      if (stageScenarios(chapter, stage.id).some(s => !results[s.id])) {
        return { chapter, stage: stage.id, key: `${chapter.id}-${stage.id}` };
      }
    }
  }
  return null;
}

/** Stages open one after the other within a chapter. */
export const isStageOpen = (results: Record<string, unknown>, chapter: Chapter, stage: Stage): boolean =>
  stage === 1 || stageScenarios(chapter, (stage - 1) as Stage).every(s => results[s.id]);
