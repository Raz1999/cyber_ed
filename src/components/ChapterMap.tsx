import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Chapter, isStageOpen, STAGES, stageScenarios } from '../data';
import { starsFor } from '../game/progress';
import { useGameStore } from '../store/gameStore';
import { Colors, Radius, Space, TOUCH } from '../theme';
import { Stage } from '../types/scenario';
import AppText from './AppText';
import { Fox } from './art';
import Icon from './Icon';
import Stars from './Stars';

/** One chapter on the map: the fox in its disguise, and three stages in a row. */
export default function ChapterMap({ chapter, current, onPlay }: {
  chapter: Chapter;
  /** The recommended stage, if it is in this chapter. */
  current: Stage | null;
  onPlay: (stage: Stage) => void;
}) {
  const results = useGameStore(s => s.results);
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={styles.portrait}><Fox size={76} chapter={chapter.id} /></View>
        <View style={styles.fill}>
          <AppText heading={3}>{chapter.title}</AppText>
          <AppText size="small" color={Colors.muted}>{chapter.subtitle}</AppText>
        </View>
      </View>
      <View style={styles.stages}>
        {STAGES.map(({ id, title }) => {
          const open = isStageOpen(results, chapter, id);
          const stars = starsFor(results, stageScenarios(chapter, id));
          const status = !open ? 'ייפתח אחרי השלב הקודם' : stars === 0 ? 'עוד לא שיחקתם' : stars === 1 ? 'כוכב אחד מתוך 3' : `${stars} כוכבים מתוך 3`;
          return (
            <Pressable
              key={id}
              role="button"
              disabled={!open}
              aria-disabled={!open}
              aria-label={`${chapter.title}, שלב ${id}: ${title}. ${status}`}
              onPress={() => onPlay(id)}
              style={({ pressed }) => [styles.stage, !open && styles.locked, current === id && styles.current, pressed && styles.pressed]}
            >
              {open ? <Stars count={stars} /> : <Icon name="lock" size={20} color={Colors.muted} />}
              <AppText bold size="small" center color={open ? Colors.ink : Colors.muted}>{title}</AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: Space.md, padding: Space.md, borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.line, backgroundColor: Colors.surface },
  row: { flexDirection: 'row', alignItems: 'center', gap: Space.md },
  portrait: { padding: Space.sm, borderRadius: Radius.lg, backgroundColor: Colors.primarySoft },
  fill: { flex: 1 },
  stages: { flexDirection: 'row', flexWrap: 'wrap', gap: Space.sm },
  stage: {
    flexGrow: 1, flexBasis: 92, minHeight: TOUCH + 16, alignItems: 'center', justifyContent: 'center', gap: Space.xs,
    padding: Space.xs, borderRadius: Radius.md, borderWidth: 2, borderBottomWidth: 5, borderColor: Colors.control, backgroundColor: Colors.surface,
  },
  locked: { backgroundColor: Colors.page, borderColor: Colors.line, borderBottomWidth: 2 },
  current: { backgroundColor: Colors.goldSoft, borderColor: Colors.ink },
  pressed: { backgroundColor: Colors.primarySoft },
});
