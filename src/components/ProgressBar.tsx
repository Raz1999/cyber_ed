import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Colors } from '../theme';

/** Purely visual: the same information always appears next to it as text. */
export default function ProgressBar({ ratio, color = Colors.primary }: { ratio: number; color?: string }) {
  const pct = Math.round(Math.min(Math.max(ratio, 0), 1) * 100);
  return (
    <View aria-hidden style={styles.track}>
      <View style={[styles.fill, { width: `${pct}%`, backgroundColor: color }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { height: 12, borderRadius: 6, backgroundColor: Colors.line, overflow: 'hidden' },
  fill: { height: 12, borderRadius: 6 },
});
