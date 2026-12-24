import React from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../components/AppText';
import ReadAloud from '../components/ReadAloud';
import Screen from '../components/Screen';
import { RULES } from '../data/rules';
import { Colors, Radius, Space } from '../theme';

const SPOKEN = RULES.map(r => `${r.title}. ${r.body}`).join(' ');

export default function RulesScreen() {
  return (
    <Screen back="למסך הראשי" title="ששת כללי הזהב">
      <AppText>הכללים שאף אחד לא מספר, ושעוצרים כמעט כל הונאה. שווה להעתיק לפתק ליד הטלפון.</AppText>
      <ReadAloud text={SPOKEN} />
      {RULES.map((rule, i) => (
        <View key={rule.id} style={styles.card}>
          <AppText heading={2} size="lead" color={Colors.primary}>{`${i + 1}. ${rule.title}`}</AppText>
          <AppText>{rule.body}</AppText>
          <AppText size="small" color={Colors.muted}>{`למשל: ${rule.example}`}</AppText>
        </View>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: Colors.surface, borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.line, padding: Space.md, gap: Space.sm },
});
