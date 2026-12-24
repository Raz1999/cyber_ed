import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Colors, Radius, Space, TOUCH } from '../theme';
import AppText from './AppText';
import Icon from './Icon';

interface Props {
  text: string;
  state: 'open' | 'wrong' | 'right';
  /** Explanation, shown inside the card once it was chosen. */
  note?: string;
  disabled: boolean;
  onPress: () => void;
}

export default function OptionCard({ text, state, note, disabled, onPress }: Props) {
  if (state !== 'open') {
    const right = state === 'right';
    const color = right ? Colors.success : Colors.danger;
    return (
      <View role="status" style={[styles.card, styles[state]]}>
        <Icon name={right ? 'check-circle' : 'x-circle'} color={color} />
        <View style={styles.body}>
          <AppText size="small" bold color={color}>{right ? 'התשובה הנכונה' : 'לא הפעם'}</AppText>
          <AppText bold={right}>{text}</AppText>
          {note && <AppText size="small" color={color}>{note}</AppText>}
        </View>
      </View>
    );
  }
  return (
    <Pressable
      role="button"
      disabled={disabled}
      aria-disabled={disabled}
      aria-label={text}
      onPress={onPress}
      style={({ pressed }) => [styles.card, styles.open, pressed && styles.pressed]}
    >
      <Icon name="circle" color={Colors.control} />
      <View style={styles.body}><AppText>{text}</AppText></View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: TOUCH + 8, flexDirection: 'row', alignItems: 'center', gap: Space.md, padding: Space.md,
    borderRadius: Radius.md, borderWidth: 2, borderBottomWidth: 5,
  },
  open: { backgroundColor: Colors.surface, borderColor: Colors.control },
  wrong: { backgroundColor: Colors.dangerSoft, borderColor: Colors.danger, borderBottomWidth: 2 },
  right: { backgroundColor: Colors.successSoft, borderColor: Colors.success, borderBottomWidth: 2 },
  pressed: { backgroundColor: Colors.primarySoft },
  body: { flex: 1, gap: Space.xs },
});
