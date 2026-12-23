import React from 'react';
import { StyleSheet, View } from 'react-native';
import { rankFor } from '../game/progress';
import { useGameStore } from '../store/gameStore';
import { Colors, Radius, Space } from '../theme';
import AppText from './AppText';
import Icon from './Icon';
import ProgressBar from './ProgressBar';

export default function RankMeter() {
  const points = useGameStore(s => s.points);
  const rank = rankFor(points);
  return (
    <View style={styles.box}>
      <View style={styles.row}>
        <Icon name="shield" size={28} />
        <AppText bold style={styles.fill}>{`הדרגה שלכם: ${rank.name}`}</AppText>
        <AppText bold>{`${points} נק׳`}</AppText>
      </View>
      <ProgressBar ratio={rank.ratio} />
      <AppText size="small">
        {rank.next ? `עוד ${rank.next.missing} נקודות לדרגת ״${rank.next.name}״` : 'הגעתם לדרגה הגבוהה ביותר!'}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { backgroundColor: Colors.goldSoft, borderRadius: Radius.lg, padding: Space.md, gap: Space.sm },
  row: { flexDirection: 'row', alignItems: 'center', gap: Space.sm },
  fill: { flex: 1 },
});
