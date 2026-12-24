import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react-native';
import Question from '../src/questions';
import { ALL_SCENARIOS } from '../src/data';
import { DialogScenario, SortScenario } from '../src/types/scenario';

const byId = (id: string) => ALL_SCENARIOS.find(s => s.id === id)!;
const setup = (id: string, isDone = false) => {
  const onDone = jest.fn();
  const onStep = jest.fn();
  render(<Question scenario={byId(id)} isDone={isDone} onDone={onDone} onStep={onStep} />);
  return { onDone, onStep };
};
const press = (text: string | RegExp) => fireEvent.press(screen.getByText(text));
const outcome = (value: string) => expect.objectContaining({ outcome: value });

describe('spot', () => {
  const [harmless, fee, link] = [/ממתינה במרכז המיון/, /אגרת שחרור/, 'israel-post.shipping-update.com'];

  it('says how many signs there are, and ends only when all were found', () => {
    const { onDone } = setup('scenario-1');
    expect(screen.getByText('מצאו את שני סימני האזהרה')).toBeTruthy();
    press(fee);
    expect(onDone).not.toHaveBeenCalled();
    expect(screen.getByText('מצאתם 1 מתוך 2')).toBeTruthy();
    expect(screen.getByText(/סכום קטן נועד/)).toBeTruthy();
    press(link);
    expect(onDone).toHaveBeenCalledWith(outcome('first'));
  });
  it('gives a hint after a harmless part, and continues', () => {
    const { onDone } = setup('scenario-1');
    press(harmless);
    expect(screen.getByText(/חפשו מה מבקשים מכם/)).toBeTruthy();
    press(fee);
    press(link);
    expect(onDone).toHaveBeenCalledWith(outcome('second'));
  });
  it('shows every sign when done', () => {
    setup('scenario-1', true);
    expect(screen.getByText(/סכום קטן נועד/)).toBeTruthy();
    expect(screen.getByText(/מה שקובע הוא הסוף/)).toBeTruthy();
  });
});

describe('verdict', () => {
  it.each([
    ['toll-debt', 'זו הונאה', 'first'],
    ['toll-debt', 'נראה אמיתי', 'missed'],
    ['legit-clinic', 'נראה אמיתי', 'first'],
    ['legit-clinic', 'זו הונאה', 'missed'],
  ])('%s: "%s" → %s', (id, button, expected) => {
    const { onDone } = setup(id);
    press(button);
    expect(onDone).toHaveBeenCalledWith(outcome(expected));
  });
});

describe('choice', () => {
  const [right, wrong1, wrong2] = ['מנתקים ומתקשרים למספר שבגב הכרטיס', /מקריאים מהר/, /מבקשים שם מלא/];

  it('ends on the right answer', () => {
    const { onDone } = setup('scenario-2');
    press(right);
    expect(onDone).toHaveBeenCalledWith(outcome('first'));
  });
  it('explains a wrong answer on the spot and lets the player choose again', () => {
    const { onDone } = setup('scenario-2');
    press(wrong1);
    expect(screen.getByText(/הוא פותח להם את הדלת/)).toBeTruthy();
    expect(onDone).not.toHaveBeenCalled();
    press(right);
    expect(onDone).toHaveBeenCalledWith(outcome('second'));
  });
  it('ends after two wrong answers', () => {
    const { onDone } = setup('scenario-2');
    press(wrong1);
    press(wrong2);
    expect(onDone).toHaveBeenCalledTimes(1);
    expect(onDone).toHaveBeenCalledWith(outcome('missed'));
  });
});

describe('sort', () => {
  const s = byId('sort-secrets') as SortScenario;
  it.each([[0, 'first'], [2, 'second'], [3, 'missed']])('%i mistakes → %s', (mistakes, expected) => {
    const { onDone } = setup(s.id);
    s.items.forEach((item, i) => press((i < mistakes ? !item.answer : item.answer) ? s.yes : s.no));
    expect(onDone).toHaveBeenCalledTimes(1);
    expect(onDone).toHaveBeenCalledWith(outcome(expected));
  });
});

describe('dialog', () => {
  const s = byId('dialog-bank') as DialogScenario;
  it('reveals a tactic for every good reply and counts mistakes', () => {
    const { onDone } = setup(s.id);
    press(s.steps[0].options.find(o => !o.isCorrect)!.text);
    for (const step of s.steps) {
      expect(onDone).not.toHaveBeenCalled();
      press(step.options.find(o => o.isCorrect)!.text);
      expect(screen.getByText(new RegExp(`חשפתם תחבולה: ${step.tactic}`))).toBeTruthy();
    }
    expect(onDone).toHaveBeenCalledWith(outcome('second'));
  });
});
