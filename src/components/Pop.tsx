import React, { useEffect, useRef } from 'react';
import { Animated, Platform, StyleProp, ViewStyle } from 'react-native';
import { prefersReducedMotion } from '../utils/web';

/** A gentle entrance. Does nothing when the device asks for reduced motion. */
export default function Pop({ children, delay = 0, style }: {
  children: React.ReactNode; delay?: number; style?: StyleProp<ViewStyle>;
}) {
  const value = useRef(new Animated.Value(prefersReducedMotion() ? 1 : 0)).current;
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const spring = Animated.spring(value, {
      toValue: 1, delay, friction: 6, tension: 80, useNativeDriver: Platform.OS !== 'web',
    });
    spring.start();
    return () => spring.stop();
  }, [value, delay]);
  return (
    <Animated.View
      style={[
        { opacity: value, transform: [{ scale: value.interpolate({ inputRange: [0, 1], outputRange: [0.9, 1] }) }] },
        style,
      ]}
    >
      {children}
    </Animated.View>
  );
}
