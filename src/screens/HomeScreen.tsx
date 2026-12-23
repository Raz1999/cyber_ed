import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import AppText from '../components/AppText';
import Button from '../components/Button';
import Icon from '../components/Icon';
import ProgressBar from '../components/ProgressBar';
import RankMeter from '../components/RankMeter';
import Screen from '../components/Screen';
import { Chapter, CHAPTERS } from '../data';
import { countLearned, currentStreak, dayKey } from '../game/progress';
import { RootStackParamList } from '../navigation/types';
import { useGameStore } from '../store/gameStore';
import { Colors, Radius, Space } from '../theme';
import WelcomeScreen from './WelcomeScreen';

export default function HomeScreen() {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const { hasStarted, playerName, results, streak, lastDaily, certificateDate } = useGameStore();

  if (!hasStarted) return <WelcomeScreen />;

  const today = dayKey();
  const doneToday = lastDaily === today;
  const days = currentStreak(streak, lastDaily, today);

  return (
    <Screen>
      <AppText heading={1} size="title" style={styles.greeting}>
        {playerName ? `שלום, ${playerName}` : 'מגן דיגיטלי'}
      </AppText>

      <View style={styles.daily}>
        <View style={styles.row}>
          <Icon name="sun" size={28} color={Colors.gold} />
          <AppText heading={2} size="lead" color={Colors.surface} style={styles.fill}>התרגול היומי</AppText>
          {days > 0 && (
            <View style={styles.streak}>
              <AppText bold size="small">{days === 1 ? 'יום 1' : `${days} ימים ברצף`}</AppText>
            </View>
          )}
        </View>
        <AppText color={Colors.surface}>
          {doneToday ? 'סיימתם להיום. נתראה מחר עם 5 שאלות חדשות.' : '5 שאלות קצרות, בערך 3 דקות. בלי שעון ובלי לחץ.'}
        </AppText>
        {!doneToday && <Button label="מתחילים" icon="play" variant="gold" onPress={() => navigation.navigate('Play', { round: 'daily' })} />}
      </View>

      <RankMeter />

      <Pressable
        role="button"
        onPress={() => navigation.navigate('Help')}
        style={({ pressed }) => [styles.link, styles.help, pressed && styles.pressed]}
      >
        <Icon name="life-buoy" size={28} color={Colors.danger} />
        <View style={styles.fill}>
          <AppText bold color={Colors.danger}>קרה לי עכשיו משהו חשוד</AppText>
          <AppText size="small">מה עושים ולמי מתקשרים</AppText>
        </View>
      </Pressable>

      <AppText heading={2} size="lead" style={styles.section}>לומדים לפי נושא</AppText>
      {CHAPTERS.map(chapter => (
        <ChapterCard
          key={chapter.id}
          chapter={chapter}
          learned={countLearned(results, chapter.scenarios)}
          onPress={() => navigation.navigate('Play', { round: chapter.id })}
        />
      ))}

      {certificateDate && <Button label="התעודה שלי" icon="award" variant="gold" onPress={() => navigation.navigate('Certificate')} />}
      <Button label="ששת כללי הזהב" icon="book-open" variant="outline" onPress={() => navigation.navigate('Rules')} />
      <Button label="גודל כתב והגדרות" icon="settings" variant="outline" onPress={() => navigation.navigate('Settings')} />
    </Screen>
  );
}

function ChapterCard({ chapter, learned, onPress }: { chapter: Chapter; learned: number; onPress: () => void }) {
  const total = chapter.scenarios.length;
  const done = learned === total;
  return (
    <Pressable role="button" onPress={onPress} style={({ pressed }) => [styles.link, pressed && styles.pressed]}>
      <View style={[styles.badge, done && styles.badgeDone]}>
        <Icon name={done ? 'check' : chapter.icon} size={28} color={done ? Colors.success : Colors.primary} />
      </View>
      <View style={[styles.fill, styles.cardText]}>
        <AppText bold>{chapter.title}</AppText>
        <AppText size="small" color={Colors.muted}>{chapter.subtitle}</AppText>
        <ProgressBar ratio={learned / total} color={done ? Colors.success : Colors.primary} />
        <AppText size="small" color={Colors.muted}>{`${learned} מתוך ${total} נלמדו`}</AppText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  greeting: { paddingTop: Space.md },
  section: { paddingTop: Space.sm },
  row: { flexDirection: 'row', alignItems: 'center', gap: Space.sm },
  fill: { flex: 1 },
  daily: { backgroundColor: Colors.primary, borderRadius: Radius.lg, padding: Space.lg, gap: Space.md },
  streak: { backgroundColor: Colors.gold, borderRadius: Radius.sm, paddingHorizontal: Space.md, paddingVertical: Space.xs },
  link: {
    flexDirection: 'row', alignItems: 'center', gap: Space.md, padding: Space.md,
    backgroundColor: Colors.surface, borderRadius: Radius.lg, borderWidth: 2, borderColor: Colors.line,
  },
  help: { borderColor: Colors.danger },
  pressed: { backgroundColor: Colors.primarySoft },
  badge: { width: 56, height: 56, borderRadius: Radius.md, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.primarySoft },
  badgeDone: { backgroundColor: Colors.successSoft },
  cardText: { gap: Space.xs },
});
