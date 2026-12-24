import React, { useState } from 'react';
import MessageView from '../components/MessageView';
import Mission from '../components/Mission';
import OwlSays from '../components/OwlSays';
import { outcomeFor } from '../game/progress';
import { SpotScenario } from '../types/scenario';
import { QuestionProps } from './types';

const MAX_WRONG = 3;
const COUNT: Record<number, string> = { 2: 'שני', 3: 'שלושת', 4: 'ארבעת' };

/** Keys of the parts that are warning signs: "sender", "0", "1"... */
export const flagKeys = ({ message }: SpotScenario): string[] => [
  ...(message.senderFlag ? ['sender'] : []),
  ...message.parts.flatMap((p, i) => (p.flag ? [String(i)] : [])),
];

export default function SpotQuestion({ scenario, isDone, onDone, onStep }: QuestionProps<SpotScenario>) {
  const [found, setFound] = useState<string[]>([]);
  const [harmless, setHarmless] = useState<string[]>([]);
  const keys = flagKeys(scenario);
  const left = keys.length - found.length;

  const press = (key: string) => {
    if (keys.includes(key)) {
      const now = [...found, key];
      setFound(now);
      if (now.length === keys.length) {
        onDone({ outcome: outcomeFor(harmless.length, MAX_WRONG - 1), text: 'מצאתם את כל הסימנים. כל אחד מהם לבדו מספיק כדי לעצור.' });
      } else onStep(true);
    } else {
      const now = [...harmless, key];
      setHarmless(now);
      onStep(false);
      if (now.length >= MAX_WRONG) {
        onDone({ outcome: 'missed', text: 'סימנו לכם בהודעה את כל סימני האזהרה. שווה לקרוא אותם בנחת.' });
      }
    }
  };

  return (
    <>
      <Mission
        icon="search"
        title={`מצאו את ${COUNT[keys.length]} סימני האזהרה`}
        how="לוחצים על כל שורה שנראית חשודה."
      />
      <MessageView
        message={scenario.message}
        onPressPart={isDone ? undefined : press}
        found={isDone ? keys : found}
        harmless={harmless}
        counter={`מצאתם ${found.length} מתוך ${keys.length}`}
      />
      {!isDone && harmless.length > 0 && <OwlSays text={scenario.hint} />}
      {!isDone && harmless.length === 0 && found.length > 0 && (
        <OwlSays mood="happy" text={left === 1 ? 'יפה! נשאר עוד סימן אחד.' : `יפה! נשארו עוד ${left} סימנים.`} />
      )}
    </>
  );
}
