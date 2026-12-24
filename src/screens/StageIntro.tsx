import React from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../components/AppText';
import { Fox, Owl } from '../components/art';
import Button from '../components/Button';
import Pop from '../components/Pop';
import Screen from '../components/Screen';
import { Chapter, STAGES } from '../data';
import { Colors, Radius, Space } from '../theme';
import { Stage } from '../types/scenario';

const LINES: Record<Stage, (disguise: string) => string> = {
  1: d => `השועל שוב בשכונה, והפעם הוא מחופש ל${d}. בואו נלמד להכיר את התחבולות שלו.`,
  2: d => `השועל משתכלל. התחפושת של ה${d} נראית אמיתית יותר, אז מסתכלים טוב על הפרטים.`,
  3: d => `הגיע הזמן לפגוש אותו פנים אל פנים. בסוף השלב הזה תנהלו שיחה עם ה${d} המזויף.`,
};

export default function StageIntro({ chapter, stage, count, onStart }: {
  chapter: Chapter; stage: Stage; count: number; onStart: () => void;
}) {
  return (
    <Screen back="למסך הראשי">
      <View style={styles.scene}>
        <Pop><Fox size={190} chapter={chapter.id} /></Pop>
        <AppText heading={1} size="title" color={Colors.surface} center>{`${chapter.title}: ${STAGES[stage - 1].title}`}</AppText>
        <AppText color={Colors.onNight} center>{`שלב ${stage} מתוך 3, ${count} תיקים`}</AppText>
      </View>
      <View style={styles.row}>
        <Owl size={80} />
        <View style={styles.bubble}><AppText>{LINES[stage](chapter.disguise)}</AppText></View>
      </View>
      <Button label="יוצאים לחקירה" icon="search" variant="gold" onPress={onStart} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  scene: { alignItems: 'center', gap: Space.sm, padding: Space.lg, borderRadius: Radius.lg, backgroundColor: Colors.night },
  row: { flexDirection: 'row', alignItems: 'center', gap: Space.sm },
  bubble: { flex: 1, padding: Space.md, borderRadius: Radius.lg, borderWidth: 2, borderColor: Colors.gold, backgroundColor: Colors.goldSoft },
});
