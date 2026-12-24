import React, { useState } from 'react';
import MessageView from '../components/MessageView';
import Mission from '../components/Mission';
import Notebook, { flagKeys } from '../components/Notebook';
import OwlSays from '../components/OwlSays';
import { outcomeFor } from '../game/progress';
import { SpotScenario } from '../types/scenario';
import { QuestionProps } from './types';

const MAX_WRONG = 3;
const COUNT: Record<number, string> = { 2: 'שני', 3: 'שלושת', 4: 'ארבעת' };

export default function SpotQuestion({ scenario, isDone, onDone, onStep }: QuestionProps<SpotScenario>) {
  const [found, setFound] = useState<string[]>([]);
  const [harmless, setHarmless] = useState<string[]>([]);
  const keys = flagKeys(scenario.message);
  const marked = isDone ? [...found, ...keys.filter(k => !found.includes(k))] : found;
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
        how="נגעו בתוך המסך בכל מקום חשוד: משפט, קישור או שם השולח."
      />
      <MessageView
        message={scenario.message}
        onPressPart={isDone ? undefined : press}
        found={marked}
        harmless={harmless}
      />
      {!isDone && harmless.length > 0 && <OwlSays text={scenario.hint} />}
      {!isDone && harmless.length === 0 && found.length > 0 && (
        <OwlSays mood="happy" text={left === 1 ? 'יפה! נשאר עוד סימן אחד.' : `יפה! נשארו עוד ${left} סימנים.`} />
      )}
      <Notebook message={scenario.message} found={marked} counter={`מצאתם ${found.length} מתוך ${keys.length}`} />
    </>
  );
}
