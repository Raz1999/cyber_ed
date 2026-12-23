import React from 'react';
import { StyleSheet, View } from 'react-native';
import { TextScale, useGameStore } from '../store/gameStore';
import { Space } from '../theme';
import AppText from './AppText';
import Button from './Button';

const OPTIONS: { scale: TextScale; label: string }[] = [
  { scale: 1, label: 'רגיל' },
  { scale: 1.2, label: 'גדול' },
  { scale: 1.4, label: 'ענק' },
];

export default function TextSizePicker() {
  const textScale = useGameStore(s => s.textScale);
  const setTextScale = useGameStore(s => s.setTextScale);
  return (
    <View role="group" aria-label="גודל הכתב" style={styles.group}>
      <AppText bold>גודל הכתב</AppText>
      <View style={styles.row}>
        {OPTIONS.map(o => (
          <Button
            key={o.scale}
            label={o.label}
            variant="outline"
            selected={o.scale === textScale}
            onPress={() => setTextScale(o.scale)}
            style={styles.option}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  group: { gap: Space.sm },
  row: { flexDirection: 'row', gap: Space.sm },
  option: { flex: 1, paddingHorizontal: Space.xs },
});
