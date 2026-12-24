import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Channel, Message } from '../types/scenario';
import { Colors, Radius, Space } from '../theme';
import { splitAddresses } from '../utils/bidi';
import AppText from './AppText';
import Icon from './Icon';
import Simulation, { hasDarkHeader } from './Simulation';

interface Props {
  message: Message;
  /** When set, the places in the message can be tapped. Called with "sender", or the index of the part. */
  onPressPart?: (key: string) => void;
  /** Places marked as warning signs, in the order of their numbers in the notebook. */
  found?: string[];
  /** Places that were checked and are fine. */
  harmless?: string[];
}

const isLatin = (text: string) => !/[\u0590-\u05FF]/.test(text);

/** Chats split into several bubbles; everything else is one continuous text. */
const separateBubbles = (channel: Channel) => channel === 'whatsapp' || channel === 'call';

function PartText({ text, color, bold }: { text: string; color?: string; bold?: boolean }) {
  if (/\.zip$/.test(text)) {
    return (
      <View style={styles.file}>
        <Icon name="paperclip" color={Colors.muted} />
        <AppText style={styles.ltr}>{text}</AppText>
      </View>
    );
  }
  return (
    <AppText bold={bold} color={color} style={isLatin(text) && styles.ltr}>
      {splitAddresses(text).map((piece, i) =>
        piece.address && !bold ? <Text key={i} style={styles.link}>{piece.text}</Text> : piece.text
      )}
    </AppText>
  );
}

/** The message as it would look on a real phone. The player taps places inside it. */
export default function MessageView({ message, onPressPart, found = [], harmless = [] }: Props) {
  const { channel } = message;

  const place = (key: string, text: string) => {
    const isSender = key === 'sender';
    const number = found.indexOf(key) + 1;
    const checked = harmless.includes(key);
    const light = isSender && hasDarkHeader(channel) && !number;
    const content = (
      <>
        <View style={styles.text}><PartText text={text} bold={isSender} color={light ? Colors.surface : undefined} /></View>
        {number > 0 && <View style={styles.number}><AppText size="small" bold color={Colors.surface}>{String(number)}</AppText></View>}
        {checked && <Icon name="check" size={20} color={light ? Colors.surface : Colors.muted} />}
      </>
    );
    if (onPressPart && !number && !checked) {
      return (
        <Pressable
          key={key}
          role="button"
          aria-label={isSender ? `השולח: ${text}` : text}
          onPress={() => onPressPart(key)}
          style={({ pressed, hovered }: any) => [styles.place, styles.target, hovered && styles.hovered, pressed && styles.pressed]}
        >
          {content}
        </Pressable>
      );
    }
    return <View key={key} style={[styles.place, number > 0 && styles.marked]}>{content}</View>;
  };

  const parts = message.parts.map((p, i) => place(String(i), p.text));
  return (
    <Simulation channel={channel} sender={place('sender', message.sender)}>
      {separateBubbles(channel)
        ? parts.map((part, i) => <Bubble key={i} channel={channel}>{part}</Bubble>)
        : message.alarm ? <View style={styles.alarm}><Icon name="alert-octagon" size={48} color={Colors.danger} />{parts}</View>
        : channel === 'sms' ? <Bubble channel={channel}>{parts}</Bubble> : parts}
    </Simulation>
  );
}

/** A speech bubble; `mine` is the player's side of the conversation. */
export function Bubble({ channel, mine, children }: { channel: Channel; mine?: boolean; children: React.ReactNode }) {
  return (
    <View style={[styles.bubble, channel === 'sms' && styles.sms, mine ? styles.mine : styles.theirs]}>
      {children}
      {channel !== 'call' && <View aria-hidden style={styles.time}><AppText size="small" color={Colors.muted}>10:32</AppText></View>}
    </View>
  );
}

const styles = StyleSheet.create({
  place: { flexDirection: 'row', alignItems: 'center', gap: Space.sm, borderRadius: Radius.sm, paddingHorizontal: Space.xs, paddingVertical: Space.xs },
  target: { minHeight: 48 },
  hovered: { backgroundColor: 'rgba(255, 200, 61, 0.35)' },
  pressed: { backgroundColor: Colors.gold },
  marked: { backgroundColor: Colors.dangerSoft, outlineWidth: 2, outlineStyle: 'solid', outlineColor: Colors.danger } as any,
  text: { flex: 1 },
  number: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.danger },
  link: { color: Colors.link, textDecorationLine: 'underline' },
  ltr: { writingDirection: 'ltr' },
  file: { flexDirection: 'row', alignItems: 'center', gap: Space.sm, padding: Space.md, borderRadius: Radius.sm, borderWidth: 1, borderColor: Colors.line, backgroundColor: Colors.page },
  alarm: { alignItems: 'center', gap: Space.sm, padding: Space.md, borderRadius: Radius.md, borderWidth: 4, borderColor: Colors.danger, backgroundColor: Colors.dangerSoft },
  bubble: { maxWidth: '92%', padding: Space.sm, borderRadius: Radius.lg, backgroundColor: Colors.surface },
  sms: { backgroundColor: Colors.smsBubble },
  theirs: { alignSelf: 'flex-start', borderTopStartRadius: 4 },
  mine: { alignSelf: 'flex-end', borderTopEndRadius: 4, backgroundColor: Colors.chatMine },
  time: { alignItems: 'flex-end' },
});
