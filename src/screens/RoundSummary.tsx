import React, { useEffect, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import AppText from '../components/AppText';
import { Fox, Owl, Town } from '../components/art';
import Button from '../components/Button';
import Confetti from '../components/Confetti';
import Icon from '../components/Icon';
import RankMeter from '../components/RankMeter';
import Screen from '../components/Screen';
import Stars from '../components/Stars';
import { ALL_SCENARIOS, Chapter, nextStage } from '../data';
import { ruleById } from '../data/rules';
import { countLearned, currentStreak, dayKey, POINTS } from '../game/progress';
import { RootStackParamList } from '../navigation/types';
import { useGameStore } from '../store/gameStore';
import { Colors, Radius, Space } from '../theme';
import { Outcome, Scenario, Stage } from '../types/scenario';
import { focusElement } from '../utils/web';

interface Props {
  scenarios: Scenario[];
  outcomes: Outcome[];
  /** null for the daily round */
  place: { chapter: Chapter; stage: Stage } | null;
  onAgain: () => void;
}

export default function RoundSummary({ scenarios, outcomes, place, onAgain }: Props) {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const { streak, lastDaily, certificateDate, results } = useGameStore();
  const ref = useRef<View>(null);
  useEffect(() => focusElement(ref.current), []);

  const solved = outcomes.filter(o => o !== 'missed').length;
  const stars = outcomes.every(o => o === 'first') ? 3 : outcomes.includes('missed') ? 1 : 2;
  const earned = outcomes.reduce((sum, o) => sum + POINTS[o], 0);
  const rules = [...new Set(scenarios.map(s => s.rule))].map(ruleById);
  const days = currentStreak(streak, lastDaily, dayKey());
  const next = nextStage(results);

  return (
    <Screen>
      {stars === 3 && <Confetti />}
      <View ref={ref} {...({ tabIndex: -1 } as object)} style={styles.scene}>
        <Stars count={stars} size={60} animated />
        <AppText heading={1} size="display" center color={Colors.surface}>
          {stars === 3 ? 'חקירה מושלמת!' : stars === 2 ? 'כל התיקים פוענחו!' : 'סוף החקירה'}
        </AppText>
        <AppText center color={Colors.onNight}>
          {`${stars === 1 ? 'כוכב אחד' : `${stars} כוכבים`}. פתרתם ${solved} מתוך ${scenarios.length} וצברתם ${earned} נקודות.`}
        </AppText>
        {!place && (
          <AppText center bold color={Colors.gold}>
            {days > 1 ? `${days} ימים ברצף. התיק הבא מחכה מחר.` : 'התיק הבא מחכה מחר.'}
          </AppText>
        )}
        <View style={styles.actors}>
          <Owl size={92} mood="happy" />
          <Fox size={92} chapter={place?.chapter.id} defeated />
        </View>
        <Town ratio={countLearned(results, ALL_SCENARIOS) / ALL_SCENARIOS.length} />
      </View>

      <RankMeter />

      {certificateDate && <Button label="לתעודה שלי" icon="award" variant="gold" onPress={() => navigation.navigate('Certificate')} />}
      {place && next && next.key !== `${place.chapter.id}-${place.stage}` && (
        <Button label="לשלב הבא" icon="play" variant="gold" onPress={() => navigation.navigate('Play', { round: next.key })} />
      )}
      {place && stars < 3 && <Button label="לשחק שוב, בשביל 3 כוכבים" icon="rotate-ccw" variant="outline" onPress={onAgain} />}
      <Button label="למסך הראשי" variant="outline" icon="home" onPress={() => navigation.popToTop()} />

      <View style={styles.card}>
        <AppText heading={2} size="lead">מה לוקחים מכאן</AppText>
        {rules.map(rule => (
          <View key={rule.id} style={styles.rule}>
            <Icon name="check" color={Colors.success} />
            <AppText style={styles.fill}>{rule.title}</AppText>
          </View>
        ))}
        {solved < scenarios.length && (
          <AppText size="small" color={Colors.muted}>מה שחמק הפעם יחזור בתיק היומי, עד שזה יהיה קל.</AppText>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scene: { alignItems: 'center', gap: Space.sm, paddingTop: Space.lg, borderRadius: Radius.lg, overflow: 'hidden', backgroundColor: Colors.night, outlineStyle: 'none' } as any,
  actors: { flexDirection: 'row', gap: Space.xl, marginTop: Space.sm },
  card: { backgroundColor: Colors.surface, borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.line, padding: Space.md, gap: Space.md },
  rule: { flexDirection: 'row', gap: Space.sm, alignItems: 'center' },
  fill: { flex: 1 },
});
