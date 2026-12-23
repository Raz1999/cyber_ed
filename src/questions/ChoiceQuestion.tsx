import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AppText from '../components/AppText';
import Icon from '../components/Icon';
import { shuffle } from '../game/rounds';
import { Colors, Radius, Space, TOUCH } from '../theme';
import { ChoiceOption, ChoiceScenario } from '../types/scenario';
import { QuestionProps } from './types';

export default function ChoiceQuestion({ scenario, isDone, isLocked, onAnswer }: QuestionProps<ChoiceScenario>) {
  // A new order each time, so the position of the answer can't be memorised.
  const [options] = useState(() => shuffle(scenario.options));
  const [tried, setTried] = useState<ChoiceOption[]>([]);

  return (
    <>
      <View style={styles.situation}><AppText>{scenario.situation}</AppText></View>
      <AppText bold size="lead">{scenario.task}</AppText>
      {options.map(option => {
        const wrong = tried.includes(option) && !option.isCorrect;
        const right = isDone && option.isCorrect;
        const disabled = isLocked || wrong;
        return (
          <Pressable
            key={option.text}
            role="button"
            disabled={disabled}
            aria-disabled={disabled}
            aria-label={right ? `התשובה הנכונה: ${option.text}` : wrong ? `לא נכון: ${option.text}` : option.text}
            onPress={() => {
              setTried(t => [...t, option]);
              onAnswer({ isCorrect: option.isCorrect, feedback: option.feedback });
            }}
            style={({ pressed }) => [styles.option, pressed && styles.pressed, wrong && styles.wrong, right && styles.right]}
          >
            <Icon
              name={right ? 'check-circle' : wrong ? 'x-circle' : 'circle'}
              color={right ? Colors.success : wrong ? Colors.danger : Colors.control}
            />
            <AppText bold={right} style={styles.text}>{option.text}</AppText>
          </Pressable>
        );
      })}
    </>
  );
}

const styles = StyleSheet.create({
  situation: { backgroundColor: Colors.surface, borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.line, padding: Space.md },
  option: {
    minHeight: TOUCH + 8, flexDirection: 'row', alignItems: 'center', gap: Space.md, padding: Space.md,
    backgroundColor: Colors.surface, borderRadius: Radius.md, borderWidth: 2, borderColor: Colors.control,
  },
  pressed: { backgroundColor: Colors.primarySoft },
  wrong: { backgroundColor: Colors.dangerSoft, borderColor: Colors.danger },
  right: { backgroundColor: Colors.successSoft, borderColor: Colors.success },
  text: { flex: 1 },
});
