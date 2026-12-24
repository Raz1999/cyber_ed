import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import AppText from '../components/AppText';
import Feedback from '../components/Feedback';
import ReadAloud from '../components/ReadAloud';
import RoundTrack from '../components/RoundTrack';
import Screen from '../components/Screen';
import { ALL_SCENARIOS, findStage, STAGES, stageScenarios } from '../data';
import { comboOf, countLearned, dayKey } from '../game/progress';
import { dailyRound } from '../game/rounds';
import { RootStackParamList } from '../navigation/types';
import Question, { spokenText } from '../questions';
import { useGameStore } from '../store/gameStore';
import { Colors, Space } from '../theme';
import { Outcome, Result, Scenario } from '../types/scenario';
import { focusElement, playTune } from '../utils/web';
import RoundSummary from './RoundSummary';
import StageIntro from './StageIntro';

const tune = (name: 'good' | 'oops' | 'win') => {
  if (useGameStore.getState().sound) playTune(name);
};

function buildRound(round: string): Scenario[] {
  if (round === 'daily') return dailyRound(ALL_SCENARIOS, useGameStore.getState().review, dayKey());
  const found = findStage(round);
  return found ? stageScenarios(found.chapter, found.stage) : [];
}

export default function PlayScreen() {
  const { params } = useRoute<RouteProp<RootStackParamList, 'Play'>>();
  // A new round gets a fresh screen, also when moving straight on to the next stage.
  return <Round key={params.round} round={params.round} />;
}

function Round({ round }: { round: string }) {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const [scenarios] = useState(() => buildRound(round));
  const [started, setStarted] = useState(round === 'daily');
  const [outcomes, setOutcomes] = useState<Outcome[]>([]);
  const [index, setIndex] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const [game, setGame] = useState(1);
  const { recordAnswer, completeDaily, earnCertificate } = useGameStore.getState();
  const headingRef = useRef<any>(null);

  const place = findStage(round);
  const scenario = scenarios[index];

  // An address with an unknown stage leads home.
  useEffect(() => {
    if (scenarios.length === 0) navigation.replace('Home');
  }, [scenarios, navigation]);

  useEffect(() => {
    if (started && index > 0) focusElement(headingRef.current);
  }, [index, started]);

  if (scenarios.length === 0) return null;

  if (!started && place) {
    return <StageIntro chapter={place.chapter} stage={place.stage} count={scenarios.length} onStart={() => setStarted(true)} />;
  }

  if (!scenario) {
    return (
      <RoundSummary
        scenarios={scenarios}
        outcomes={outcomes}
        place={place}
        onAgain={() => {
          setOutcomes([]);
          setIndex(0);
          setGame(game + 1);
        }}
      />
    );
  }

  const handleDone = (given: Result) => {
    setResult(given);
    setOutcomes(o => [...o, given.outcome]);
    recordAnswer(scenario.id, given.outcome);
    tune(given.outcome === 'missed' ? 'oops' : 'good');
  };

  const handleNext = () => {
    if (index === scenarios.length - 1) {
      if (!place) completeDaily(dayKey());
      if (countLearned(useGameStore.getState().results, ALL_SCENARIOS) === ALL_SCENARIOS.length) {
        earnCertificate(dayKey());
      }
      tune('win');
    }
    setResult(null);
    setIndex(index + 1);
  };

  const title = place ? `${place.chapter.title}, ${STAGES[place.stage - 1].title}` : 'התיק היומי';

  return (
    <Screen back="למסך הראשי">
      <View style={styles.progress}>
        <AppText size="small" color={Colors.muted}>{`${title}: תיק ${index + 1} מתוך ${scenarios.length}`}</AppText>
        <RoundTrack total={scenarios.length} outcomes={outcomes} />
      </View>
      <View ref={headingRef} {...({ tabIndex: -1 } as object)} style={styles.heading}>
        <AppText heading={1} size="title">{scenario.title}</AppText>
      </View>
      <Question
        key={`${game}-${index}`}
        scenario={scenario}
        isDone={!!result}
        onDone={handleDone}
        onStep={isCorrect => tune(isCorrect ? 'good' : 'oops')}
      />
      {result ? (
        <Feedback
          result={result}
          tip={scenario.tip}
          combo={comboOf(outcomes)}
          isLast={index === scenarios.length - 1}
          onNext={handleNext}
        />
      ) : (
        <ReadAloud text={spokenText(scenario)} />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  progress: { gap: Space.sm },
  heading: { outlineStyle: 'none' } as any,
});
