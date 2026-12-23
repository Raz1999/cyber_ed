import React from 'react';
import ChoiceQuestion from './ChoiceQuestion';
import SpotQuestion from './SpotQuestion';
import VerdictQuestion from './VerdictQuestion';
import { QuestionProps } from './types';
import { Scenario } from '../types/scenario';

/** A real-or-scam question has two answers, so a second try would give it away. */
export const attemptsFor = (s: Scenario) => (s.type === 'verdict' ? 1 : 2);

/** The text that "read aloud" speaks. */
export function spokenText(s: Scenario): string {
  if (s.type === 'choice') return [s.situation, s.task, ...s.options.map(o => o.text)].join('. ');
  const lead = s.type === 'spot' ? s.task : `${s.context ?? ''} אמיתי או הונאה?`;
  return [lead, `השולח: ${s.message.sender}`, ...s.message.parts.map(p => p.text)].join('. ');
}

export default function Question({ scenario, ...rest }: QuestionProps) {
  switch (scenario.type) {
    case 'spot': return <SpotQuestion scenario={scenario} {...rest} />;
    case 'verdict': return <VerdictQuestion scenario={scenario} {...rest} />;
    case 'choice': return <ChoiceQuestion scenario={scenario} {...rest} />;
  }
}
