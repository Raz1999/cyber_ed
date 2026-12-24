import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../components/AppText';
import { Fox } from '../components/art';
import Icon from '../components/Icon';
import Mission from '../components/Mission';
import Pop from '../components/Pop';
import ProgressBar from '../components/ProgressBar';
import { CHAPTERS } from '../data';
import { outcomeFor } from '../game/progress';
import { Colors, Radius, Space } from '../theme';
import { DialogScenario } from '../types/scenario';
import { focusElement } from '../utils/web';
import OptionList from './OptionList';
import { QuestionProps } from './types';

const ALLOWED = 2;

export default function DialogQuestion({ scenario, isDone, onDone, onStep }: QuestionProps<DialogScenario>) {
  const [step, setStep] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const { steps } = scenario;
  const line = useRef<View>(null);

  useEffect(() => {
    if (step > 0 && step < steps.length) focusElement(line.current);
  }, [step, steps.length]);

  const next = () => {
    setStep(step + 1);
    if (step + 1 < steps.length) return onStep(true);
    onDone({ outcome: outcomeFor(mistakes, ALLOWED), text: scenario.ending });
  };

  const chapter = CHAPTERS.find(c => c.scenarios.includes(scenario))?.id;
  const power = Math.max(0, steps.length - step);

  return (
    <>
      <Mission icon="message-circle" title="העימות עם השועל" how={`${steps.length} חילופי דברים. בכל פעם בוחרים תשובה אחת.`} />
      <AppText>{scenario.intro}</AppText>

      <View style={styles.stage}>
        <Fox size={104} chapter={chapter} defeated={isDone} />
        <View style={styles.fill}>
          <View style={styles.row}>
            <Icon name={scenario.channel === 'call' ? 'phone-call' : 'message-circle'} size={20} color={Colors.gold} />
            <AppText bold color={Colors.surface} style={styles.fill}>{scenario.caller}</AppText>
          </View>
          <AppText size="small" color={Colors.onNight}>
            {isDone ? 'לשועל נגמרו התחבולות!' : `תחבולות שנשארו לשועל: ${power}`}
          </AppText>
          <ProgressBar ratio={power / steps.length} color={Colors.fox} />
        </View>
      </View>

      {steps.slice(0, step + 1).map((s, i) => (
        <View key={s.says} ref={i === step ? line : undefined} {...({ tabIndex: -1 } as object)} style={styles.exchange}>
          <Pop><View style={styles.fox}><AppText>{s.says}</AppText></View></Pop>
          {i < step ? (
            <>
              <View style={styles.you}><AppText color={Colors.surface}>{s.options.find(o => o.isCorrect)!.text}</AppText></View>
              <View style={styles.row}>
                <Icon name="eye" size={20} color={Colors.success} />
                <AppText size="small" color={Colors.success} style={styles.fill}>
                  {`חשפתם תחבולה: ${s.tactic}. ${s.options.find(o => o.isCorrect)!.feedback}`}
                </AppText>
              </View>
            </>
          ) : (
            <>
              <AppText bold>מה עונים?</AppText>
              <OptionList
                options={s.options}
                maxWrong={Infinity}
                isDone={false}
                onWrong={() => {
                  setMistakes(m => m + 1);
                  onStep(false);
                }}
                onRight={next}
              />
            </>
          )}
        </View>
      ))}
    </>
  );
}

const styles = StyleSheet.create({
  stage: { flexDirection: 'row', alignItems: 'center', gap: Space.md, padding: Space.md, borderRadius: Radius.lg, backgroundColor: Colors.night },
  row: { flexDirection: 'row', alignItems: 'center', gap: Space.sm },
  fill: { flex: 1, gap: Space.xs },
  exchange: { gap: Space.md, outlineStyle: 'none' } as any,
  fox: { alignSelf: 'flex-start', maxWidth: '92%', padding: Space.md, borderRadius: Radius.lg, borderTopStartRadius: 4, backgroundColor: Colors.foxSoft, borderWidth: 2, borderColor: Colors.fox },
  you: { alignSelf: 'flex-end', maxWidth: '92%', padding: Space.md, borderRadius: Radius.lg, borderTopEndRadius: 4, backgroundColor: Colors.primary },
});
