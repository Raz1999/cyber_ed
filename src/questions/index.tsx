import React from 'react';
import ChoiceQuestion from './ChoiceQuestion';
import DialogQuestion from './DialogQuestion';
import SortQuestion from './SortQuestion';
import SpotQuestion from './SpotQuestion';
import VerdictQuestion from './VerdictQuestion';
import { QuestionProps } from './types';
import { Scenario } from '../types/scenario';

/** The text that "read aloud" speaks. */
export function spokenText(s: Scenario): string {
  switch (s.type) {
    case 'choice': return [s.task, s.situation, ...(s.message?.parts.map(p => p.text) ?? []), ...s.options.map(o => o.text)].join('. ');
    case 'sort': return [s.task, ...s.items.map(i => i.text)].join('. ');
    case 'dialog': return [s.intro, s.steps[0].says, ...s.steps[0].options.map(o => o.text)].join('. ');
    default: {
      const lead = s.type === 'spot' ? 'מצאו את סימני האזהרה' : `אמיתי או הונאה? ${s.context ?? ''}`;
      return [lead, `השולח: ${s.message.sender}`, ...s.message.parts.map(p => p.text)].join('. ');
    }
  }
}

export default function Question({ scenario, ...rest }: QuestionProps) {
  switch (scenario.type) {
    case 'spot': return <SpotQuestion scenario={scenario} {...rest} />;
    case 'verdict': return <VerdictQuestion scenario={scenario} {...rest} />;
    case 'choice': return <ChoiceQuestion scenario={scenario} {...rest} />;
    case 'sort': return <SortQuestion scenario={scenario} {...rest} />;
    case 'dialog': return <DialogQuestion scenario={scenario} {...rest} />;
  }
}
