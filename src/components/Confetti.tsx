import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Platform, StyleSheet, View } from 'react-native';
import { prefersReducedMotion } from '../utils/web';

const COLORS = ['#FFC83D', '#E8742A', '#0F5CAF', '#14603A', '#D6336C'];
const PIECES = Array.from({ length: 28 }, (_, i) => ({
  left: (i * 37) % 100, size: 8 + (i % 3) * 4, color: COLORS[i % 5], start: ((i * 13) % 10) / 30,
}));

/** Falls once and disappears. Not shown when the device asks for reduced motion. */
export default function Confetti() {
  const time = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const fall = Animated.timing(time, { toValue: 1, duration: 3000, easing: Easing.linear, useNativeDriver: Platform.OS !== 'web' });
    fall.start();
    return () => fall.stop();
  }, [time]);
  if (prefersReducedMotion()) return null;
  return (
    <View aria-hidden pointerEvents="none" style={styles.layer}>
      {PIECES.map((p, i) => (
        <Animated.View
          key={i}
          style={{
            position: 'absolute', left: `${p.left}%`, width: p.size, height: p.size * 1.5, backgroundColor: p.color,
            opacity: time.interpolate({ inputRange: [0, 0.8, 1], outputRange: [1, 1, 0] }),
            transform: [
              { translateY: time.interpolate({ inputRange: [p.start, 1], outputRange: [-40, 700], extrapolate: 'clamp' }) },
              { rotate: time.interpolate({ inputRange: [0, 1], outputRange: ['0deg', `${360 + i * 40}deg`] }) },
            ],
          }}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({ layer: { ...StyleSheet.absoluteFillObject, overflow: 'hidden', zIndex: 1 } });
