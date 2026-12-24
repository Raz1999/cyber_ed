import React from 'react';
import { Pressable, StyleProp, StyleSheet, ViewStyle } from 'react-native';
import { Colors, Radius, Space, TOUCH } from '../theme';
import AppText from './AppText';
import Icon, { IconName } from './Icon';

interface Props {
  label: string;
  onPress: () => void;
  icon?: IconName;
  variant?: 'primary' | 'outline' | 'quiet' | 'gold';
  selected?: boolean;
  style?: StyleProp<ViewStyle>;
}

export default function Button({ label, onPress, icon, variant = 'primary', selected, style }: Props) {
  const color = variant === 'primary' ? Colors.surface : variant === 'gold' ? Colors.ink : Colors.primary;
  return (
    <Pressable
      role="button"
      aria-pressed={selected}
      onPress={onPress}
      style={({ pressed }) => [styles.base, styles[variant], selected && styles.selected, pressed && styles.pressed, style]}
    >
      {icon && <Icon name={icon} color={color} />}
      <AppText bold color={color} center style={styles.label}>{label}</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: TOUCH, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: Space.sm, paddingHorizontal: Space.md, paddingVertical: Space.sm,
    borderRadius: Radius.md, borderWidth: 2, borderBottomWidth: 5, borderColor: 'transparent',
  },
  label: { flexShrink: 1 },
  primary: { backgroundColor: Colors.primary, borderBottomColor: Colors.night },
  gold: { backgroundColor: Colors.gold, borderBottomColor: '#B98200' },
  outline: { backgroundColor: Colors.surface, borderColor: Colors.primary },
  quiet: { backgroundColor: 'transparent' },
  selected: { backgroundColor: Colors.primarySoft, borderWidth: 3, borderColor: Colors.primary },
  pressed: { transform: [{ translateY: 3 }], opacity: 0.9 },
});
