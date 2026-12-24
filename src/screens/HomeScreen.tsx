import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import AppText from '../components/AppText';
import { Owl, Town } from '../components/art';
import Button from '../components/Button';
import ChapterMap from '../components/ChapterMap';
import Icon from '../components/Icon';
import RankMeter from '../components/RankMeter';
import Screen from '../components/Screen';
import { ALL_SCENARIOS, CHAPTERS, nextStage, STAGES } from '../data';
import { countLearned, currentStreak, dayKey } from '../game/progress';
import { RootStackParamList } from '../navigation/types';
import { useGameStore } from '../store/gameStore';
import { Colors, MAX_WIDTH, Radius, Space } from '../theme';
import WelcomeScreen from './WelcomeScreen';

export default function HomeScreen() {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const { hasStarted, playerName, results, streak, lastDaily, certificateDate } = useGameStore();

  if (!hasStarted) return <WelcomeScreen />;

  const today = dayKey();
  const doneToday = lastDaily === today;
  const days = currentStreak(streak, lastDaily, today);
  const learned = countLearned(results, ALL_SCENARIOS);
  const total = ALL_SCENARIOS.length;
  const next = nextStage(results);
  const play = (round: string) => navigation.navigate('Play', { round });

  const banner = (
    <View style={styles.banner}>
      <View style={styles.bannerRow}>
        <Owl size={92} mood={learned === total ? 'happy' : 'calm'} />
        <View style={styles.fill}>
          <AppText heading={1} size="title" color={Colors.surface}>{playerName ? `שלום, ${playerName}` : 'מגן דיגיטלי'}</AppText>
          <AppText color={Colors.onNight}>
            {learned === total ? 'כל השכונה מוארת. השועל ברח!' : 'כל תיק שפותרים מדליק עוד אורות בשכונה.'}
          </AppText>
          <AppText size="small" bold color={Colors.gold}>{`${learned} מתוך ${total} תיקים פוענחו`}</AppText>
        </View>
      </View>
      <Town ratio={learned / total} />
    </View>
  );

  return (
    <Screen banner={banner}>
      {next && (
        <Button
          label={`${learned === 0 ? 'לתיק הראשון' : 'ממשיכים'}: ${next.chapter.title}, ${STAGES[next.stage - 1].title}`}
          icon="search"
          variant="gold"
          onPress={() => play(next.key)}
        />
      )}

      <View style={styles.daily}>
        <View style={styles.row}>
          <Icon name="sun" size={28} color={Colors.gold} />
          <AppText heading={2} size="lead" color={Colors.surface} style={styles.fill}>התיק היומי</AppText>
          {days > 0 && (
            <View style={styles.streak}>
              <AppText bold size="small">{days === 1 ? 'יום 1' : `${days} ימים ברצף`}</AppText>
            </View>
          )}
        </View>
        <AppText color={Colors.surface}>
          {doneToday ? 'סיימתם להיום. נתראה מחר עם 5 תיקים חדשים.' : '5 תיקים מעורבבים, אחרים בכל יום. בלי שעון ובלי לחץ.'}
        </AppText>
        {!doneToday && <Button label="לתיק היומי" icon="play" variant="outline" onPress={() => play('daily')} />}
      </View>

      <RankMeter />

      <Pressable
        role="button"
        onPress={() => navigation.navigate('Help')}
        style={({ pressed }) => [styles.help, pressed && styles.pressed]}
      >
        <Icon name="life-buoy" size={28} color={Colors.danger} />
        <View style={styles.fill}>
          <AppText bold color={Colors.danger}>קרה לי עכשיו משהו חשוד</AppText>
          <AppText size="small">באמת, לא במשחק. מה עושים ולמי מתקשרים</AppText>
        </View>
      </Pressable>

      <AppText heading={2} size="lead" style={styles.section}>מפת החקירות</AppText>
      {CHAPTERS.map(chapter => (
        <ChapterMap
          key={chapter.id}
          chapter={chapter}
          current={next?.chapter === chapter ? next.stage : null}
          onPlay={stage => play(`${chapter.id}-${stage}`)}
        />
      ))}

      {certificateDate && <Button label="התעודה שלי" icon="award" variant="gold" onPress={() => navigation.navigate('Certificate')} />}
      <Button label="ששת כללי הזהב" icon="book-open" variant="outline" onPress={() => navigation.navigate('Rules')} />
      <Button label="גודל כתב, צלילים והגדרות" icon="settings" variant="outline" onPress={() => navigation.navigate('Settings')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  banner: { width: '100%', alignItems: 'center', backgroundColor: Colors.night, paddingTop: Space.md, marginBottom: Space.sm },
  bannerRow: { width: '100%', maxWidth: MAX_WIDTH, flexDirection: 'row', alignItems: 'center', gap: Space.md, paddingHorizontal: Space.md },
  section: { paddingTop: Space.sm },
  row: { flexDirection: 'row', alignItems: 'center', gap: Space.sm },
  fill: { flex: 1 },
  daily: { backgroundColor: Colors.primary, borderRadius: Radius.lg, padding: Space.md, gap: Space.md },
  streak: { backgroundColor: Colors.gold, borderRadius: Radius.sm, paddingHorizontal: Space.md, paddingVertical: Space.xs },
  help: {
    flexDirection: 'row', alignItems: 'center', gap: Space.md, padding: Space.md,
    backgroundColor: Colors.surface, borderRadius: Radius.lg, borderWidth: 2, borderColor: Colors.danger,
  },
  pressed: { backgroundColor: Colors.primarySoft },
});
