import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Outcome } from '../types/scenario';
import { Colors, Space } from '../theme';
import AppText from './AppText';
import Icon from './Icon';
import Pop from './Pop';

const LOOK = {
  first: { icon: 'star', bg: Colors.gold, fg: Colors.ink },
  second: { icon: 'check', bg: Colors.success, fg: Colors.surface },
  missed: { icon: 'rotate-ccw', bg: Colors.dangerSoft, fg: Colors.danger },
} as const;

/** One stop for each question of the round. The text above it says the same in words. */
export default function RoundTrack({ total, outcomes }: { total: number; outcomes: Outcome[] }) {
  return (
    <View aria-hidden style={styles.row}>
      {Array.from({ length: total }, (_, i) => {
        const look = outcomes[i] && LOOK[outcomes[i]];
        return (
          <React.Fragment key={i}>
            {i > 0 && <View style={[styles.line, i <= outcomes.length && styles.lineDone]} />}
            {look ? (
              <Pop><View style={[styles.stop, { backgroundColor: look.bg, borderColor: look.fg }]}><Icon name={look.icon} size={20} color={look.fg} /></View></Pop>
            ) : (
              <View style={[styles.stop, i === outcomes.length && styles.current]}>
                <AppText size="small" bold color={i === outcomes.length ? Colors.surface : Colors.muted}>{String(i + 1)}</AppText>
              </View>
            )}
          </React.Fragment>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  line: { flex: 1, height: 4, backgroundColor: Colors.line },
  lineDone: { backgroundColor: Colors.primary },
  stop: {
    width: 40, height: 40, borderRadius: 20, borderWidth: 2, borderColor: Colors.line,
    alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.surface, marginHorizontal: Space.xs / 2,
  },
  current: { backgroundColor: Colors.primary, borderColor: Colors.primary },
});
