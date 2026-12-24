import React from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../components/AppText';
import Button from '../components/Button';
import MessageView from '../components/MessageView';
import { Space } from '../theme';
import { VerdictScenario } from '../types/scenario';
import { QuestionProps } from './types';

export default function VerdictQuestion({ scenario, isDone, isLocked, onAnswer }: QuestionProps<VerdictScenario>) {
  const answer = (saysScam: boolean) =>
    onAnswer({
      isCorrect: saysScam === scenario.isScam,
      feedback: `${scenario.isScam ? 'זו הונאה.' : 'זו הודעה אמיתית.'} ${scenario.explanation}`,
    });

  return (
    <>
      {scenario.context && <AppText>{scenario.context}</AppText>}
      <AppText bold size="lead">אמיתי או הונאה?</AppText>
      <MessageView message={scenario.message} reveal={isDone} />
      {!isLocked && (
        <View style={styles.row}>
          <Button label="נראה אמיתי" icon="thumbs-up" variant="outline" onPress={() => answer(false)} style={styles.half} />
          <Button label="זו הונאה" icon="alert-triangle" variant="outline" onPress={() => answer(true)} style={styles.half} />
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: Space.md },
  half: { flexGrow: 1, flexBasis: 150, minHeight: 72 },
});
