import React from 'react';
import { View } from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { Colors } from '../theme';

export type IconName = React.ComponentProps<typeof Feather>['name'];

/** Decorative icon: always next to text, so it is hidden from screen readers. */
export default function Icon({ name, size = 24, color = Colors.ink }: {
  name: IconName; size?: number; color?: string;
}) {
  return (
    <View aria-hidden>
      <Feather name={name} size={size} color={color} />
    </View>
  );
}
