import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Colors, Radius, Space } from '../theme';
import AppText from './AppText';
import Icon, { IconName } from './Icon';

/** Says exactly what to do, and how many answers are expected. Same place in every question. */
export default function Mission({ icon, title, how }: { icon: IconName; title: string; how: string }) {
  return (
    <View style={styles.box}>
      <View style={styles.badge}><Icon name={icon} size={26} color={Colors.ink} /></View>
      <View style={styles.text}>
        <AppText bold color={Colors.surface}>{title}</AppText>
        <AppText size="small" color={Colors.onNight}>{how}</AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flexDirection: 'row', alignItems: 'center', gap: Space.md, padding: Space.md, borderRadius: Radius.lg, backgroundColor: Colors.night },
  badge: { width: 48, height: 48, borderRadius: 24, backgroundColor: Colors.gold, alignItems: 'center', justifyContent: 'center' },
  text: { flex: 1 },
});
