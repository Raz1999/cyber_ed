import React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Rect } from 'react-native-svg';
import { Channel } from '../types/scenario';
import { Colors, Radius, Space } from '../theme';
import AppText from './AppText';
import Icon, { IconName } from './Icon';

interface Props {
  channel: Channel;
  /** The sender line, placed where the real app would show it. */
  sender: React.ReactNode;
  children: React.ReactNode;
}

/** Channels whose sender is written in light text on a dark bar. */
export const hasDarkHeader = (channel: Channel) => channel === 'whatsapp' || channel === 'call';

const Avatar = ({ icon, color = Colors.muted }: { icon: IconName; color?: string }) => (
  <View style={[styles.avatar, { backgroundColor: color }]}><Icon name={icon} color={Colors.surface} /></View>
);

// A decorative pattern that looks like a QR code and leads nowhere.
const QR = Array.from({ length: 81 }, (_, i) => i).filter(i => {
  const [x, y] = [i % 9, Math.floor(i / 9)];
  const corner = (cx: number, cy: number) => Math.max(Math.abs(x - cx), Math.abs(y - cy));
  const near = Math.min(corner(1, 1), corner(7, 1), corner(1, 7));
  return near <= 1 || (i * 7 + y * 3) % 5 < 2;
});

/** A phone (or a street sign) that looks like the place where such a message really appears. */
export default function Simulation({ channel, sender, children }: Props) {
  if (channel === 'sign') {
    return (
      <View style={styles.sign}>
        <View style={styles.signHead}><Icon name="map-pin" /><View style={styles.fill}>{sender}</View></View>
        <View aria-hidden style={styles.center}>
          <Svg width={120} height={120} viewBox="-0.5 -0.5 10 10">
            {QR.map(i => <Rect key={i} x={i % 9} y={Math.floor(i / 9)} width="1.02" height="1.02" fill={Colors.ink} />)}
          </Svg>
        </View>
        {children}
      </View>
    );
  }

  const dark = channel === 'call';
  const barColor = channel === 'whatsapp' ? Colors.chatHeader : dark ? Colors.night : Colors.surface;
  const onBar = hasDarkHeader(channel) ? Colors.surface : Colors.ink;

  return (
    <View style={styles.phone}>
      <View aria-hidden style={[styles.status, { backgroundColor: barColor }]}>
        <AppText size="small" bold color={onBar}>10:32</AppText>
        <View style={styles.statusIcons}>
          <Icon name="wifi" size={18} color={onBar} />
          <Icon name="battery" size={22} color={onBar} />
        </View>
      </View>

      {(channel === 'sms' || channel === 'whatsapp') && (
        <>
          <View style={[styles.bar, { backgroundColor: barColor }, channel === 'sms' && styles.barLine]}>
            <Icon name="chevron-right" color={onBar} />
            <Avatar icon="user" color={channel === 'whatsapp' ? '#4B8A80' : Colors.control} />
            <View style={styles.fill}>{sender}</View>
            <Icon name={channel === 'whatsapp' ? 'video' : 'phone'} color={onBar} />
          </View>
          <View style={[styles.page, channel === 'whatsapp' && styles.chatPage]}>
            <View style={styles.day}><AppText size="small" color={Colors.muted}>היום</AppText></View>
            {children}
          </View>
          <View aria-hidden style={[styles.inputBar, channel === 'whatsapp' && styles.chatPage]}>
            <View style={styles.input}><AppText size="small" color={Colors.muted}>{channel === 'whatsapp' ? 'הודעה' : 'הודעת טקסט'}</AppText></View>
            <Icon name="mic" color={Colors.muted} />
          </View>
        </>
      )}

      {channel === 'email' && (
        <>
          <View style={[styles.bar, styles.barLine]}>
            <Icon name="chevron-right" />
            <AppText size="small" color={Colors.muted} style={styles.fill}>דואר נכנס</AppText>
            <Icon name="trash-2" color={Colors.muted} />
          </View>
          <View style={styles.page}>
            <View style={styles.from}>
              <Avatar icon="user" color={Colors.primary} />
              <View style={styles.fill}>
                <AppText size="small" color={Colors.muted}>מאת:</AppText>
                {sender}
              </View>
            </View>
            {children}
          </View>
        </>
      )}

      {channel === 'web' && (
        <>
          <View style={[styles.bar, styles.barLine]}>
            <View style={styles.address}><Icon name="lock" size={18} color={Colors.muted} /><View style={styles.fill}>{sender}</View></View>
            <Icon name="more-vertical" color={Colors.muted} />
          </View>
          <View style={styles.page}>{children}</View>
        </>
      )}

      {channel === 'social' && (
        <>
          <View style={[styles.bar, styles.barLine]}>
            <Avatar icon="star" color={Colors.primary} />
            <View style={styles.fill}>
              {sender}
              <AppText size="small" color={Colors.muted}>ממומן</AppText>
            </View>
          </View>
          <View style={styles.page}>
            <View aria-hidden style={styles.video}><Icon name="play-circle" size={48} color={Colors.surface} /></View>
            {children}
          </View>
          <View aria-hidden style={styles.reactions}>
            {([['thumbs-up', 'אהבתי'], ['message-square', 'תגובה'], ['share-2', 'שיתוף']] as [IconName, string][]).map(([icon, label]) => (
              <View key={icon} style={styles.reaction}><Icon name={icon} size={18} color={Colors.muted} /><AppText size="small" color={Colors.muted}>{label}</AppText></View>
            ))}
          </View>
        </>
      )}

      {channel === 'call' && (
        <View style={styles.call}>
          <View style={styles.center}>
            <View style={styles.caller}><Icon name="user" size={36} color={Colors.surface} /></View>
            {sender}
            <AppText size="small" color={Colors.onNight}>מה שומעים בשיחה:</AppText>
          </View>
          {children}
          <View aria-hidden style={styles.callButtons}>
            <View style={[styles.round, { backgroundColor: Colors.nightSoft }]}><Icon name="mic-off" color={Colors.surface} /></View>
            <View style={[styles.round, { backgroundColor: '#C62B1B' }]}><Icon name="phone-off" color={Colors.surface} /></View>
            <View style={[styles.round, { backgroundColor: Colors.nightSoft }]}><Icon name="volume-2" color={Colors.surface} /></View>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  phone: {
    width: '100%', maxWidth: 440, alignSelf: 'center', overflow: 'hidden',
    borderRadius: 32, borderWidth: 8, borderColor: '#1B2430', backgroundColor: Colors.surface,
  },
  status: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Space.md, paddingTop: Space.xs },
  statusIcons: { flexDirection: 'row', alignItems: 'center', gap: Space.sm },
  bar: { flexDirection: 'row', alignItems: 'center', gap: Space.sm, paddingHorizontal: Space.sm, paddingVertical: Space.sm },
  barLine: { borderBottomWidth: 1, borderBottomColor: Colors.line },
  avatar: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  fill: { flex: 1 },
  center: { alignItems: 'center', gap: Space.sm },
  page: { padding: Space.md, gap: Space.sm },
  chatPage: { backgroundColor: Colors.chatPage },
  day: { alignSelf: 'center', paddingHorizontal: Space.md, borderRadius: Radius.sm, backgroundColor: Colors.surface },
  inputBar: { flexDirection: 'row', alignItems: 'center', gap: Space.sm, padding: Space.sm },
  input: { flex: 1, borderRadius: 24, borderWidth: 1, borderColor: Colors.line, backgroundColor: Colors.surface, paddingHorizontal: Space.md, paddingVertical: Space.xs },
  from: { flexDirection: 'row', alignItems: 'center', gap: Space.sm, paddingBottom: Space.sm, borderBottomWidth: 1, borderBottomColor: Colors.line },
  address: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: Space.sm, paddingHorizontal: Space.md, borderRadius: 24, backgroundColor: Colors.page },
  video: { height: 120, borderRadius: Radius.sm, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.nightSoft },
  reactions: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-around', gap: Space.sm, padding: Space.sm, borderTopWidth: 1, borderTopColor: Colors.line },
  reaction: { flexDirection: 'row', alignItems: 'center', gap: Space.xs },
  call: { backgroundColor: Colors.night, padding: Space.md, gap: Space.md },
  caller: { width: 76, height: 76, borderRadius: 38, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.nightSoft },
  callButtons: { flexDirection: 'row', justifyContent: 'center', gap: Space.lg, paddingTop: Space.sm },
  round: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center' },
  sign: { width: '100%', maxWidth: 440, alignSelf: 'center', padding: Space.md, gap: Space.md, borderRadius: Radius.md, borderWidth: 6, borderColor: Colors.primary, backgroundColor: Colors.surface },
  signHead: { flexDirection: 'row', alignItems: 'center', gap: Space.sm },
});
