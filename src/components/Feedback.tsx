import React, { useEffect, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { POINTS } from '../game/progress';
import { Colors, Radius, Space } from '../theme';
import { Result } from '../types/scenario';
import { focusElement } from '../utils/web';
import AppText from './AppText';
import { Owl } from './art';
import Button from './Button';
import Pop from './Pop';

interface Props {
  result: Result;
  tip: string;
  /** Flawless answers in a row, this one included. */
  combo: number;
  isLast: boolean;
  onNext: () => void;
}

const TITLES = { first: 'מצוין, בלי אף טעות!', second: 'הצלחתם!', missed: 'הפעם זה חמק, וזה בסדר' };

/** Shown on the page rather than over it, so the solution above stays readable. */
export default function Feedback({ result, tip, combo, isLast, onNext }: Props) {
  const ref = useRef<View>(null);
  useEffect(() => focusElement(ref.current), []);

  const good = result.outcome !== 'missed';
  const tone = good ? Colors.success : Colors.danger;
  const points = POINTS[result.outcome];

  return (
    <View ref={ref} testID="feedback" role="status" {...({ tabIndex: -1 } as object)} style={styles.anchor}>
      <Pop>
        <View style={[styles.box, { borderColor: tone, backgroundColor: good ? Colors.successSoft : Colors.dangerSoft }]}>
          <View style={styles.row}>
            <Owl size={76} mood={good ? 'happy' : 'think'} />
            <View style={styles.fill}>
              <AppText heading={2} size="lead" color={tone}>{TITLES[result.outcome]}</AppText>
              {points > 0 && (
                <AppText bold color={tone}>{`\u2066+${points}\u2069 נק׳${combo >= 2 ? `, ${combo} מושלמות ברצף!` : ''}`}</AppText>
              )}
            </View>
          </View>
          <AppText>{result.text}</AppText>
          <View style={styles.tip}>
            <AppText bold>כדאי לזכור</AppText>
            <AppText>{tip}</AppText>
          </View>
          <Button label={isLast ? 'לסיכום' : 'לתיק הבא'} onPress={onNext} />
        </View>
      </Pop>
    </View>
  );
}

const styles = StyleSheet.create({
  anchor: { outlineStyle: 'none' } as any,
  box: { borderWidth: 2, borderRadius: Radius.lg, padding: Space.md, gap: Space.md },
  row: { flexDirection: 'row', alignItems: 'center', gap: Space.sm },
  fill: { flex: 1 },
  tip: { backgroundColor: Colors.goldSoft, borderRadius: Radius.sm, padding: Space.md, gap: Space.xs },
});
