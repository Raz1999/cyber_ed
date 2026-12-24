import { Answer, Scenario } from '../types/scenario';

export interface QuestionProps<S extends Scenario = Scenario> {
  scenario: S;
  /** The question was answered for good: show the full solution. */
  isDone: boolean;
  /** Feedback is on screen, so input is paused. */
  isLocked: boolean;
  onAnswer: (answer: Answer) => void;
}
