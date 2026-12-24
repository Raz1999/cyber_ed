import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Colors, Radius, Space } from '../theme';
import AppText from './AppText';
import { Mood, Owl } from './art';
import Pop from './Pop';

/** A hint or reaction from the owl. Announced by screen readers when it appears. */
export default function OwlSays({ text, mood = 'think' }: { text: string; mood?: Mood }) {
  return (
    <Pop key={text}>
      <View role="status" style={styles.row}>
        <Owl size={64} mood={mood} />
        <View style={styles.bubble}><AppText>{text}</AppText></View>
      </View>
    </Pop>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: Space.sm },
  bubble: { flex: 1, backgroundColor: Colors.goldSoft, borderRadius: Radius.lg, padding: Space.md, borderWidth: 2, borderColor: Colors.gold },
});
