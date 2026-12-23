import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../components/AppText';
import Button from '../components/Button';
import Icon from '../components/Icon';
import NameField from '../components/NameField';
import Screen from '../components/Screen';
import TextSizePicker from '../components/TextSizePicker';
import { useGameStore } from '../store/gameStore';
import { Colors, Space } from '../theme';

export default function WelcomeScreen() {
  const start = useGameStore(s => s.start);
  const [name, setName] = useState('');
  return (
    <Screen>
      <View style={styles.top}>
        <Icon name="shield" size={64} color={Colors.primary} />
        <AppText heading={1} size="display" center>מגן דיגיטלי</AppText>
        <AppText size="lead" center>
          משחק קצר שמלמד להבחין בין הודעה אמיתית להונאה. כאן מותר לטעות, ושום דבר לא באמת קורה.
        </AppText>
      </View>
      <TextSizePicker />
      <NameField value={name} onChange={setName} />
      <Button label="בואו נתחיל" icon="play" onPress={() => start(name)} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  top: { alignItems: 'center', gap: Space.sm, paddingVertical: Space.md },
});
