import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../components/AppText';
import Button from '../components/Button';
import NameField from '../components/NameField';
import Screen from '../components/Screen';
import TextSizePicker from '../components/TextSizePicker';
import { useGameStore } from '../store/gameStore';
import { Colors, Radius, Space } from '../theme';

export default function SettingsScreen() {
  const { playerName, setPlayerName, resetProgress } = useGameStore();
  const [reset, setReset] = useState<'idle' | 'asking' | 'done'>('idle');
  return (
    <Screen back="למסך הראשי" title="הגדרות">
      <TextSizePicker />
      <NameField value={playerName} onChange={setPlayerName} />
      <View style={styles.reset}>
        {reset === 'idle' && <Button label="להתחיל את המשחק מההתחלה" variant="outline" onPress={() => setReset('asking')} />}
        {reset === 'asking' && (
          <>
            <AppText bold>הנקודות, ההתקדמות והתעודה יימחקו. להמשיך?</AppText>
            <Button label="לא, להשאיר הכול" onPress={() => setReset('idle')} />
            <Button label="כן, למחוק" variant="outline" onPress={() => { resetProgress(); setReset('done'); }} />
          </>
        )}
        {reset === 'done' && <AppText role="status">ההתקדמות נמחקה. אפשר להתחיל מחדש.</AppText>}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  reset: { gap: Space.md, marginTop: Space.lg, padding: Space.md, borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.line, backgroundColor: Colors.surface },
});
