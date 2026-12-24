import React from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../components/AppText';
import MessageView from '../components/MessageView';
import Mission from '../components/Mission';
import { Colors, Radius, Space } from '../theme';
import { ChoiceScenario } from '../types/scenario';
import { QuestionProps } from './types';
import OptionList from './OptionList';

const MAX_WRONG = 2;

export default function ChoiceQuestion({ scenario, isDone, onDone, onStep }: QuestionProps<ChoiceScenario>) {
  const right = scenario.options.find(o => o.isCorrect)!;
  return (
    <>
      <Mission icon="compass" title={scenario.task} how="בוחרים תשובה אחת. טעיתם? אפשר לבחור שוב." />
      <View style={styles.situation}><AppText>{scenario.situation}</AppText></View>
      {scenario.message && <MessageView message={scenario.message} />}
      <AppText bold>בחרו תשובה אחת:</AppText>
      <OptionList
        options={scenario.options}
        maxWrong={MAX_WRONG}
        isDone={isDone}
        onWrong={(_, count) => {
          onStep(false);
          if (count >= MAX_WRONG) onDone({ outcome: 'missed', text: right.feedback });
        }}
        onRight={(option, count) => onDone({ outcome: count === 0 ? 'first' : 'second', text: option.feedback })}
      />
    </>
  );
}

const styles = StyleSheet.create({
  situation: {
    backgroundColor: Colors.surface, borderRadius: Radius.lg, borderWidth: 1, borderColor: Colors.line,
    borderStartWidth: 8, borderStartColor: Colors.gold, padding: Space.md,
  },
});
