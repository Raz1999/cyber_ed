import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../components/AppText';
import { Fox, Owl, Town } from '../components/art';
import Button from '../components/Button';
import NameField from '../components/NameField';
import Screen from '../components/Screen';
import TextSizePicker from '../components/TextSizePicker';
import { useGameStore } from '../store/gameStore';
import { Colors, MAX_WIDTH, Space } from '../theme';

export default function WelcomeScreen() {
  const start = useGameStore(s => s.start);
  const [name, setName] = useState('');
  const banner = (
    <View style={styles.banner}>
      <View style={styles.text}>
        <AppText heading={1} size="display" center color={Colors.surface}>מגן דיגיטלי</AppText>
        <AppText center color={Colors.onNight}>
          שועל ערמומי מסתובב בשכונה ומתחפש: לדוור, לפקיד בנק, למוכר ולחבר. עזרו לינשופה לחשוף אותו.
        </AppText>
      </View>
      <View style={styles.actors}>
        <Owl size={104} />
        <Fox size={104} chapter="messages" />
      </View>
      <Town ratio={0.12} />
    </View>
  );
  return (
    <Screen banner={banner}>
      <AppText center>משחק בלשים קצר שמלמד לזהות הונאות. כאן מותר לטעות, ושום דבר לא באמת קורה.</AppText>
      <TextSizePicker />
      <NameField value={name} onChange={setName} />
      <Button label="מתחילים לחקור" icon="search" variant="gold" onPress={() => start(name)} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  banner: { width: '100%', alignItems: 'center', gap: Space.md, backgroundColor: Colors.night, paddingTop: Space.lg, marginBottom: Space.sm },
  text: { maxWidth: MAX_WIDTH, gap: Space.sm, paddingHorizontal: Space.md },
  actors: { flexDirection: 'row', gap: Space.xl },
});
