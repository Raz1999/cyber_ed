import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react-native';
import Question from '../src/questions';
import { ALL_SCENARIOS } from '../src/data';

const byId = (id: string) => ALL_SCENARIOS.find(s => s.id === id)!;
const setup = (id: string, props = {}) => {
  const onAnswer = jest.fn();
  render(<Question scenario={byId(id)} isDone={false} isLocked={false} onAnswer={onAnswer} {...props} />);
  return onAnswer;
};

describe('spot', () => {
  it('accepts a warning sign and explains it', () => {
    const onAnswer = setup('scenario-1');
    fireEvent.press(screen.getByText('israel-post.shipping-update.com'));
    expect(onAnswer).toHaveBeenCalledWith({ isCorrect: true, feedback: expect.stringContaining('shipping-update.com') });
  });
  it('rejects a harmless part', () => {
    const onAnswer = setup('scenario-1');
    fireEvent.press(screen.getByText(/ממתינה במרכז המיון/));
    expect(onAnswer).toHaveBeenCalledWith(expect.objectContaining({ isCorrect: false }));
  });
  it('shows explanations only when done', () => {
    setup('scenario-1');
    expect(screen.queryByText(/סכום קטן נועד/)).toBeNull();
    setup('scenario-1', { isDone: true, isLocked: true });
    expect(screen.getByText(/סכום קטן נועד/)).toBeTruthy();
  });
});

describe('verdict', () => {
  it.each([
    ['toll-debt', 'זו הונאה', true],
    ['toll-debt', 'נראה אמיתי', false],
    ['legit-clinic', 'נראה אמיתי', true],
    ['legit-clinic', 'זו הונאה', false],
  ])('%s: "%s" → %s', (id, button, isCorrect) => {
    const onAnswer = setup(id);
    fireEvent.press(screen.getByText(button));
    expect(onAnswer).toHaveBeenCalledWith(expect.objectContaining({ isCorrect }));
  });
});

describe('choice', () => {
  it('reports the chosen option', () => {
    const onAnswer = setup('scenario-2');
    fireEvent.press(screen.getByText('מנתקים ומתקשרים למספר שבגב הכרטיס'));
    expect(onAnswer).toHaveBeenCalledWith(expect.objectContaining({ isCorrect: true }));
  });
  it('ignores presses while locked', () => {
    const onAnswer = setup('scenario-2', { isLocked: true });
    fireEvent.press(screen.getByText('מנתקים ומתקשרים למספר שבגב הכרטיס'));
    expect(onAnswer).not.toHaveBeenCalled();
  });
});
