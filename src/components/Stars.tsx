import React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import Pop from './Pop';

/** Decorative; the number of stars is always given in words as well. */
export default function Stars({ count, size = 22, animated = false }: { count: number; size?: number; animated?: boolean }) {
  return (
    <View aria-hidden style={styles.row}>
      {[1, 2, 3].map(n => {
        const star = (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Path
              d="M12 2 L15 8.8 L22.3 9.5 L16.8 14.4 L18.4 21.6 L12 17.8 L5.6 21.6 L7.2 14.4 L1.7 9.5 L9 8.8 Z"
              fill={n <= count ? '#FFC83D' : 'none'} stroke={n <= count ? '#8A6100' : '#5F7890'} strokeWidth="1.5" strokeLinejoin="round"
            />
          </Svg>
        );
        return animated ? <Pop key={n} delay={n * 250}>{star}</Pop> : <View key={n}>{star}</View>;
      })}
    </View>
  );
}

const styles = StyleSheet.create({ row: { flexDirection: 'row', gap: 2, justifyContent: 'center' } });
