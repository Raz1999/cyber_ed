import React, { useEffect, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import AppText from '../components/AppText';
import Button from '../components/Button';
import Icon from '../components/Icon';
import RankMeter from '../components/RankMeter';
import Screen from '../components/Screen';
import { ruleById } from '../data/rules';
import { dayKey, currentStreak, POINTS } from '../game/progress';
import { RootStackParamList } from '../navigation/types';
import { useGameStore } from '../store/gameStore';
import { Colors, Radius, Space } from '../theme';
import { Outcome, Scenario } from '../types/scenario';
import { focusElement } from '../utils/web';

interface Props {
  scenarios: Scenario[];
  outcomes: Outcome[];
  isDaily: boolean;
  onAgain: () => void;
}

export default function RoundSummary({ scenarios, outcomes, isDaily, onAgain }: Props) {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const { streak, lastDaily, certificateDate } = useGameStore();
  const ref = useRef<View>(null);
  useEffect(() => focusElement(ref.current), []);

  const right = outcomes.filter(o => o !== 'missed').length;
  const earned = outcomes.reduce((sum, o) => sum + POINTS[o], 0);
  const rules = [...new Set(scenarios.map(s => s.rule))].map(ruleById);
  const days = currentStreak(streak, lastDaily, dayKey());

  return (
    <Screen>
      <View ref={ref} {...({ tabIndex: -1 } as object)} style={styles.top}>
        <Icon name="shield" size={64} color={Colors.primary} />
        <AppText heading={1} size="display" center>
          {right === scenarios.length ? 'סיבוב מושלם!' : 'סיימתם סיבוב!'}
        </AppText>
        <AppText size="lead" center>{`${right} מתוך ${scenarios.length} תשובות נכונות, ${earned} נקודות`}</AppText>
        {isDaily && (
          <AppText center>
            {days > 1 ? `${days} ימים ברצף. התרגול הבא מחכה מחר.` : 'התרגול הבא מחכה מחר.'}
          </AppText>
        )}
      </View>

      <RankMeter />

      <View style={styles.card}>
        <AppText heading={2} size="lead">מה לוקחים מכאן</AppText>
        {rules.map(rule => (
          <View key={rule.id} style={styles.rule}>
            <Icon name="check" color={Colors.success} />
            <AppText style={styles.fill}>{rule.title}</AppText>
          </View>
        ))}
        {right < scenarios.length && (
          <AppText size="small" color={Colors.muted}>מה שחמק הפעם יחזור בתרגול היומי, עד שזה יהיה קל.</AppText>
        )}
      </View>

      {certificateDate && <Button label="לתעודה שלי" icon="award" variant="gold" onPress={() => navigation.navigate('Certificate')} />}
      {!isDaily && <Button label="עוד סיבוב" icon="play" onPress={onAgain} />}
      <Button label="למסך הראשי" variant={isDaily ? 'primary' : 'outline'} icon="home" onPress={() => navigation.popToTop()} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  top: { alignItems: 'center', gap: Space.sm, paddingVertical: Space.lg, outlineStyle: 'none' } as any,
  card: { backgroundColor: Colors.surface, borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.line, padding: Space.md, gap: Space.md },
  rule: { flexDirection: 'row', gap: Space.sm, alignItems: 'center' },
  fill: { flex: 1 },
});
