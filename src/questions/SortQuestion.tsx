import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../components/AppText';
import Button from '../components/Button';
import Icon from '../components/Icon';
import Mission from '../components/Mission';
import Pop from '../components/Pop';
import { outcomeFor } from '../game/progress';
import { Colors, Radius, Space } from '../theme';
import { SortScenario } from '../types/scenario';
import { QuestionProps } from './types';

const ALLOWED = 2;

export default function SortQuestion({ scenario, isDone, onDone, onStep }: QuestionProps<SortScenario>) {
  const [answers, setAnswers] = useState<boolean[]>([]);
  const { items } = scenario;
  const mistakes = answers.filter((a, i) => a !== items[i].answer).length;
  const current = items[answers.length];

  const answer = (value: boolean) => {
    const now = [...answers, value];
    setAnswers(now);
    if (now.length < items.length) return onStep(value === current.answer);
    const wrong = now.filter((a, i) => a !== items[i].answer).length;
    onDone({
      outcome: outcomeFor(wrong, ALLOWED),
      text: wrong === 0 ? 'שש מתוך שש. מיון מושלם!' : `${items.length - wrong} מתוך ${items.length} נכונים. ההסברים מופיעים ברשימה.`,
    });
  };

  return (
    <>
      <Mission icon="layers" title={scenario.task} how={`${items.length} כרטיסים, אחד אחרי השני. לכל כרטיס בוחרים כפתור אחד.`} />
      {current && !isDone && (
        <>
          <Pop key={answers.length}>
            <View style={styles.card}>
              <AppText size="small" color={Colors.muted} center>{`כרטיס ${answers.length + 1} מתוך ${items.length}`}</AppText>
              <AppText bold size="lead" center style={/[\u0590-\u05FF]/.test(current.text) ? null : styles.ltr}>{current.text}</AppText>
            </View>
          </Pop>
          <View style={styles.row}>
            <Button label={scenario.yes} icon="check" variant="outline" onPress={() => answer(true)} style={styles.half} />
            <Button label={scenario.no} icon="alert-triangle" variant="outline" onPress={() => answer(false)} style={styles.half} />
          </View>
        </>
      )}
      <View role="status" style={styles.list}>
        {answers.map((a, i) => {
          const right = a === items[i].answer;
          const color = right ? Colors.success : Colors.danger;
          return (
            <View key={items[i].text} style={[styles.done, { borderColor: color, backgroundColor: right ? Colors.successSoft : Colors.dangerSoft }]}>
              <Icon name={right ? 'check-circle' : 'x-circle'} color={color} />
              <View style={styles.fill}>
                <AppText bold>{`${items[i].text}`}</AppText>
                <AppText size="small" color={color}>{`${items[i].answer ? scenario.yes : scenario.no}. ${items[i].why}`}</AppText>
              </View>
            </View>
          );
        }).reverse()}
      </View>
      {!isDone && mistakes > 0 && mistakes <= ALLOWED && <AppText size="small" color={Colors.muted}>טעויות הן חלק מהחקירה. ההסבר מופיע בכל כרטיס.</AppText>}
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 130, justifyContent: 'center', gap: Space.sm, padding: Space.lg, borderRadius: Radius.lg,
    backgroundColor: Colors.surface, borderWidth: 3, borderBottomWidth: 8, borderColor: Colors.gold,
  },
  ltr: { writingDirection: 'ltr' },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: Space.md },
  half: { flexGrow: 1, flexBasis: 150, minHeight: 76 },
  list: { gap: Space.sm },
  done: { flexDirection: 'row', alignItems: 'center', gap: Space.md, padding: Space.md, borderRadius: Radius.md, borderWidth: 2 },
  fill: { flex: 1 },
});
