import { ChapterId, Scenario } from '../types/scenario';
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
  scenarios: Scenario[];
}

// The JSON shape is verified in __tests__/content.test.ts.
export const CHAPTERS: Chapter[] = [
  {
    id: 'messages',
    title: 'הודעות ומיילים',
    subtitle: 'חבילות, חובות והחזרים שלא היו',
    icon: 'message-square',
    scenarios: messages as Scenario[],
  },
  {
    id: 'phone',
    title: 'שיחות טלפון',
    subtitle: '״מדברים מהבנק״. באמת?',
    icon: 'phone-call',
    scenarios: phone as Scenario[],
  },
  {
    id: 'shopping',
    title: 'קניות ברשת',
    subtitle: 'חנויות, מבצעים ומכירה מיד שנייה',
    icon: 'shopping-bag',
    scenarios: shopping as Scenario[],
  },
  {
    id: 'people',
    title: 'משפחה, חברים וכסף',
    subtitle: 'כשמישהו מבקש עזרה, אהבה או השקעה',
    icon: 'users',
    scenarios: people as Scenario[],
  },
];

export const ALL_SCENARIOS: Scenario[] = CHAPTERS.flatMap(c => c.scenarios);
