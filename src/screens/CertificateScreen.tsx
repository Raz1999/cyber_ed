import React, { useState } from 'react';
import { Linking, StyleSheet, View } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import AppText from '../components/AppText';
import Button from '../components/Button';
import Icon from '../components/Icon';
import Screen from '../components/Screen';
import { ALL_SCENARIOS } from '../data';
import { useGameStore } from '../store/gameStore';
import { Colors, Radius, Space } from '../theme';

const APP_URL = 'https://raz1999.github.io/cyber_ed/';
const SHARE_TEXT = `סיימתי את המשחק ״מגן דיגיטלי״ ולמדתי לזהות ${ALL_SCENARIOS.length} מצבים של הונאות ברשת. בחינם ובלי הרשמה, שווה לנסות: ${APP_URL}`;

export default function CertificateScreen() {
  const { playerName, certificateDate, points } = useGameStore();
  const [copied, setCopied] = useState(false);

  if (!certificateDate) {
    return (
      <Screen back="למסך הראשי" title="התעודה עוד מחכה לכם">
        <AppText>עונים נכון על כל השאלות בארבעת הנושאים, ומקבלים אותה כאן.</AppText>
      </Screen>
    );
  }

  return (
    <Screen back="למסך הראשי">
      <View style={styles.certificate}>
        <Icon name="award" size={72} color={Colors.primary} />
        <AppText heading={1} size="title" center>תעודת מגן דיגיטלי</AppText>
        {!!playerName && <AppText size="display" bold center>{playerName}</AppText>}
        <AppText center>
          {`על לימוד של ${ALL_SCENARIOS.length} מצבים, ועל היכולת לעצור, לבדוק ולהגן על עצמכם ועל הקרובים לכם.`}
        </AppText>
        <AppText bold center>{`${points} נקודות`}</AppText>
        <AppText size="small" color={Colors.muted} center>{certificateDate.split('-').reverse().join('.')}</AppText>
      </View>
      <AppText center>מכירים מישהו שהמשחק יכול לעזור לו?</AppText>
      <Button
        label="לשתף בוואטסאפ"
        icon="share-2"
        onPress={() => Linking.openURL(`https://wa.me/?text=${encodeURIComponent(SHARE_TEXT)}`)}
      />
      <Button
        label={copied ? 'הטקסט הועתק' : 'להעתיק טקסט לשיתוף'}
        icon={copied ? 'check' : 'copy'}
        variant="outline"
        onPress={async () => {
          await Clipboard.setStringAsync(SHARE_TEXT);
          setCopied(true);
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  certificate: {
    alignItems: 'center', gap: Space.md, padding: Space.xl, backgroundColor: Colors.surface,
    borderRadius: Radius.lg, borderWidth: 6, borderColor: Colors.gold,
  },
});
