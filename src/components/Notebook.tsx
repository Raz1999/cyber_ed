import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Message } from '../types/scenario';
import { Colors, Radius, Space } from '../theme';
import AppText from './AppText';
import Icon from './Icon';
import Pop from './Pop';

/** Keys of the places that are warning signs: "sender", "0", "1"... */
export const flagKeys = (message: Message): string[] => [
  ...(message.senderFlag ? ['sender'] : []),
  ...message.parts.flatMap((p, i) => (p.flag ? [String(i)] : [])),
];

/** The evidence so far. The numbers match the marks on the message. */
export default function Notebook({ message, found, counter }: { message: Message; found: string[]; counter?: string }) {
  return (
    <View style={styles.page}>
      <View style={styles.row}>
        <Icon name="book" />
        <AppText bold style={styles.fill}>פנקס הראיות</AppText>
        {counter && <View role="status" style={styles.counter}><AppText size="small" bold>{counter}</AppText></View>}
      </View>
      {found.map((key, i) => (
        <Pop key={key}>
          <View style={styles.entry}>
            <View style={styles.number}><AppText size="small" bold color={Colors.surface}>{String(i + 1)}</AppText></View>
            <AppText style={styles.fill}>{(key === 'sender' ? message.senderFlag : message.parts[Number(key)].flag) ?? ''}</AppText>
          </View>
        </Pop>
      ))}
      {found.length === 0 && <AppText size="small" color={Colors.muted}>כל סימן שתמצאו יירשם כאן, עם הסבר.</AppText>}
    </View>
  );
}

const styles = StyleSheet.create({
  page: { gap: Space.md, padding: Space.md, borderRadius: Radius.lg, borderWidth: 2, borderColor: Colors.gold, backgroundColor: '#FFFBEF' },
  row: { flexDirection: 'row', alignItems: 'center', gap: Space.sm },
  fill: { flex: 1 },
  counter: { backgroundColor: Colors.gold, borderRadius: Radius.sm, paddingHorizontal: Space.sm, paddingVertical: Space.xs },
  entry: { flexDirection: 'row', alignItems: 'flex-start', gap: Space.sm },
  number: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.danger },
});
