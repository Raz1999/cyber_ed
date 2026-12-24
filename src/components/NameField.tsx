import React from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { useGameStore } from '../store/gameStore';
import { Colors, Fonts, FontSizes, Radius, Space, TOUCH } from '../theme';
import AppText from './AppText';

export default function NameField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const scale = useGameStore(s => s.textScale);
  return (
    <View style={styles.group}>
      <AppText bold>איך לקרוא לכם? (לא חובה)</AppText>
      <TextInput
        aria-label="איך לקרוא לכם? לא חובה"
        value={value}
        onChangeText={onChange}
        maxLength={20}
        style={[styles.input, { fontSize: FontSizes.body * scale }]}
      />
      <AppText size="small" color={Colors.muted}>אפשר גם כינוי. השם נשמר רק במכשיר הזה ולא נשלח לשום מקום.</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  group: { gap: Space.sm },
  input: {
    minHeight: TOUCH, borderWidth: 2, borderColor: Colors.control, borderRadius: Radius.md,
    paddingHorizontal: Space.md, backgroundColor: Colors.surface, color: Colors.ink,
    fontFamily: Fonts.regular, textAlign: 'right', writingDirection: 'rtl',
  },
});
