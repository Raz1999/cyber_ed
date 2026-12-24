import React, { useEffect, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { Colors, Radius, Space } from '../theme';
import { focusElement } from '../utils/web';
import AppText from './AppText';
import Button from './Button';
import Icon from './Icon';

interface Props {
  isCorrect: boolean;
  canRetry: boolean;
  text: string;
  tip: string;
  points: number;
  isLast: boolean;
  onRetry: () => void;
  onNext: () => void;
}

/** Shown on the page rather than over it, so the message stays visible while reading why. */
export default function Feedback({ isCorrect, canRetry, text, tip, points, isLast, onRetry, onNext }: Props) {
  const ref = useRef<View>(null);
  useEffect(() => focusElement(ref.current), []);

  const tone = isCorrect ? Colors.success : Colors.danger;
  const title = isCorrect ? 'נכון!' : canRetry ? 'לא בדיוק. יש עוד ניסיון' : 'הפעם זה חמק, וזה בסדר';

  return (
    <View
      ref={ref}
      testID="feedback"
      role="status"
      {...({ tabIndex: -1 } as object)}
      style={[styles.box, { borderColor: tone, backgroundColor: isCorrect ? Colors.successSoft : Colors.dangerSoft }]}
    >
      <View style={styles.row}>
        <Icon name={isCorrect ? 'check-circle' : 'rotate-ccw'} size={28} color={tone} />
        <AppText heading={2} size="lead" color={tone} style={styles.fill}>{title}</AppText>
        {points > 0 && <AppText bold color={tone}>{`\u2066+${points}\u2069 נק׳`}</AppText>}
      </View>
      <AppText>{text}</AppText>
      {!canRetry && (
        <View style={styles.tip}>
          <AppText bold>כדאי לזכור</AppText>
          <AppText>{tip}</AppText>
        </View>
      )}
      {canRetry ? (
        <Button label="לנסות שוב" icon="rotate-ccw" onPress={onRetry} />
      ) : (
        <Button label={isLast ? 'לסיכום' : 'לשאלה הבאה'} onPress={onNext} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { borderWidth: 2, borderRadius: Radius.lg, padding: Space.md, gap: Space.md, outlineStyle: 'none' } as any,
  row: { flexDirection: 'row', alignItems: 'center', gap: Space.sm },
  fill: { flex: 1 },
  tip: { backgroundColor: Colors.goldSoft, borderRadius: Radius.sm, padding: Space.md, gap: Space.xs },
});
