import React from 'react';
import { StyleProp, Text, TextProps, TextStyle } from 'react-native';
import { Colors, Fonts, FontSizes } from '../theme';
import { protectAddresses } from '../utils/bidi';
import { useGameStore } from '../store/gameStore';

interface Props extends TextProps {
  size?: keyof typeof FontSizes;
  bold?: boolean;
  color?: string;
  /** Marks the text as a heading for screen readers. */
  heading?: 1 | 2 | 3;
  center?: boolean;
  style?: StyleProp<TextStyle>;
}

/** All text in the app goes through here, so the text-size setting applies everywhere. */
export default function AppText({
  size = 'body', bold, color = Colors.ink, heading, center, style, children, ...rest
}: Props) {
  const scale = useGameStore(s => s.textScale);
  const fontSize = Math.round(FontSizes[size] * scale);
  const headingProps = heading ? { role: 'heading' as const, 'aria-level': heading } : null;
  return (
    <Text
      {...(headingProps as object)}
      {...rest}
      style={[
        {
          fontFamily: bold || heading ? Fonts.bold : Fonts.regular,
          fontSize,
          lineHeight: Math.round(fontSize * (size === 'title' || size === 'display' ? 1.25 : 1.5)),
          color,
          textAlign: center ? 'center' : 'right',
          writingDirection: 'rtl',
        },
        style,
      ]}
    >
      {typeof children === 'string' ? protectAddresses(children) : children}
    </Text>
  );
}
