import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Channel, Message } from '../types/scenario';
import { Colors, Radius, Space, TOUCH } from '../theme';
import AppText from './AppText';
import Icon, { IconName } from './Icon';

const CHANNELS: Record<Channel, { label: string; icon: IconName }> = {
  sms: { label: 'הודעת SMS', icon: 'message-square' },
  whatsapp: { label: 'הודעת וואטסאפ', icon: 'message-circle' },
  email: { label: 'מייל', icon: 'mail' },
  web: { label: 'מה רואים', icon: 'globe' },
  social: { label: 'פוסט ברשת חברתית', icon: 'thumbs-up' },
  call: { label: 'שיחת טלפון', icon: 'phone' },
};

interface Props {
  message: Message;
  /** When set, every part becomes a button. */
  onPressPart?: (flag: string | undefined) => void;
  /** Show the warning signs, each with its explanation. */
  reveal?: boolean;
}

const isLatin = (text: string) => !/[\u0590-\u05FF]/.test(text);

export default function MessageView({ message, onPressPart, reveal = false }: Props) {
  const channel = CHANNELS[message.channel];

  const renderPart = (text: string, flag: string | undefined, key: string, isSender = false) => {
    const flagged = reveal && !!flag;
    const content = (
      <>
        <AppText bold={isSender} style={isLatin(text) && styles.ltr}>{text}</AppText>
        {flagged && (
          <View style={styles.note}>
            <Icon name="alert-triangle" size={22} color={Colors.danger} />
            <AppText size="small" color={Colors.danger} style={styles.noteText}>{flag}</AppText>
          </View>
        )}
      </>
    );
    return onPressPart ? (
      <Pressable
        key={key}
        role="button"
        aria-label={isSender ? `השולח: ${text}` : text}
        onPress={() => onPressPart(flag)}
        style={({ pressed }) => [styles.part, styles.tappable, pressed && styles.pressed]}
      >
        {content}
      </Pressable>
    ) : (
      <View key={key} style={[styles.part, flagged && styles.flagged]}>{content}</View>
    );
  };

  return (
    <View style={styles.frame}>
      <View style={styles.channel}>
        <Icon name={channel.icon} size={20} color={Colors.muted} />
        <AppText size="small" color={Colors.muted}>{channel.label}</AppText>
      </View>
      {renderPart(message.sender, message.senderFlag, 'sender', true)}
      <View style={styles.divider} />
      {message.parts.map((p, i) => renderPart(p.text, p.flag, String(i)))}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    backgroundColor: Colors.surface, borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.line,
    padding: Space.md, gap: Space.sm,
  },
  channel: { flexDirection: 'row', alignItems: 'center', gap: Space.sm },
  divider: { height: 1, backgroundColor: Colors.line },
  part: { borderRadius: Radius.sm, paddingVertical: Space.xs, gap: Space.xs },
  tappable: {
    minHeight: TOUCH, justifyContent: 'center', paddingHorizontal: Space.md, paddingVertical: Space.sm,
    borderWidth: 2, borderStyle: 'dashed', borderColor: Colors.control, backgroundColor: Colors.page,
  },
  pressed: { backgroundColor: Colors.primarySoft },
  flagged: {
    backgroundColor: Colors.dangerSoft, borderWidth: 2, borderColor: Colors.danger,
    paddingHorizontal: Space.md, paddingVertical: Space.sm,
  },
  note: { flexDirection: 'row', gap: Space.sm, alignItems: 'flex-start' },
  noteText: { flex: 1 },
  ltr: { writingDirection: 'ltr' },
});
