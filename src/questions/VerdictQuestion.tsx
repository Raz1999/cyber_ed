import React from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../components/AppText';
import Button from '../components/Button';
import MessageView from '../components/MessageView';
import Mission from '../components/Mission';
import Notebook, { flagKeys } from '../components/Notebook';
import { Space } from '../theme';
import { VerdictScenario } from '../types/scenario';
import { QuestionProps } from './types';

export default function VerdictQuestion({ scenario, isDone, onDone }: QuestionProps<VerdictScenario>) {
  const answer = (saysScam: boolean) =>
    onDone({
      outcome: saysScam === scenario.isScam ? 'first' : 'missed',
      text: `${scenario.isScam ? 'זו הונאה.' : 'זו הודעה אמיתית.'} ${scenario.explanation}`,
    });
  const { message } = scenario;
  const flags = flagKeys(message);

  return (
    <>
      <Mission icon="help-circle" title="אמיתי או הונאה?" how="קוראים את ההודעה, ואז בוחרים באחד משני הכפתורים שמתחתיה." />
      {scenario.context && <AppText>{scenario.context}</AppText>}
      <MessageView message={message} found={isDone ? flags : []} />
      {isDone && flags.length > 0 && <Notebook message={message} found={flags} />}
      {!isDone && (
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
  half: { flexGrow: 1, flexBasis: 150, minHeight: 76 },
});
