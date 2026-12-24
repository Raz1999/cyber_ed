import { Result, Scenario } from '../types/scenario';

export interface QuestionProps<S extends Scenario = Scenario> {
  scenario: S;
  /** The question is over: show the full solution and take no more input. */
  isDone: boolean;
  /** Called once, when the question is over. */
  onDone: (result: Result) => void;
  /** Called for every right or wrong step on the way. */
  onStep: (isCorrect: boolean) => void;
}
