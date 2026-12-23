import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import AppText from '../components/AppText';
import Feedback from '../components/Feedback';
import ProgressBar from '../components/ProgressBar';
import ReadAloud from '../components/ReadAloud';
import Screen from '../components/Screen';
import { ALL_SCENARIOS, CHAPTERS } from '../data';
import { countLearned, dayKey, POINTS } from '../game/progress';
import { chapterRound, dailyRound } from '../game/rounds';
import { RootStackParamList } from '../navigation/types';
import Question, { attemptsFor, spokenText } from '../questions';
import { useGameStore } from '../store/gameStore';
import { Colors, Space } from '../theme';
import { Answer, Outcome, Scenario } from '../types/scenario';
import { focusElement } from '../utils/web';
import RoundSummary from './RoundSummary';

function buildRound(round: string): Scenario[] {
  const { results, review } = useGameStore.getState();
  if (round === 'daily') return dailyRound(ALL_SCENARIOS, review, dayKey());
  const chapter = CHAPTERS.find(c => c.id === round);
  return chapter ? chapterRound(chapter.scenarios, results) : [];
}

export default function PlayScreen() {
  const { params } = useRoute<RouteProp<RootStackParamList, 'Play'>>();
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const [scenarios, setScenarios] = useState(() => buildRound(params.round));
  const [outcomes, setOutcomes] = useState<Outcome[]>([]);
  const [index, setIndex] = useState(0);
  const [attempt, setAttempt] = useState(1);
  const [answer, setAnswer] = useState<Answer | null>(null);
  const { recordAnswer, completeDaily, earnCertificate } = useGameStore.getState();
  const headingRef = useRef<any>(null);

  const isDaily = params.round === 'daily';
  const title = isDaily ? 'התרגול היומי' : CHAPTERS.find(c => c.id === params.round)?.title;
  const scenario = scenarios[index];

  // An address with an unknown chapter leads home.
  useEffect(() => {
    if (scenarios.length === 0) navigation.replace('Home');
  }, [scenarios, navigation]);

  useEffect(() => {
    if (index > 0) focusElement(headingRef.current);
  }, [index]);

  if (scenarios.length === 0) return null;

  if (!scenario) {
    return (
      <RoundSummary
        scenarios={scenarios}
        outcomes={outcomes}
        isDaily={isDaily}
        onAgain={() => {
          setScenarios(buildRound(params.round));
          setOutcomes([]);
          setIndex(0);
        }}
      />
    );
  }

  const canRetry = !!answer && !answer.isCorrect && attempt < attemptsFor(scenario);
  const isDone = !!answer && !canRetry;

  const handleAnswer = (given: Answer) => {
    setAnswer(given);
    if (!given.isCorrect && attempt < attemptsFor(scenario)) return;
    const outcome: Outcome = !given.isCorrect ? 'missed' : attempt === 1 ? 'first' : 'second';
    setOutcomes(o => [...o, outcome]);
    recordAnswer(scenario.id, outcome);
  };

  const handleNext = () => {
    if (index === scenarios.length - 1) {
      if (isDaily) completeDaily(dayKey());
      if (countLearned(useGameStore.getState().results, ALL_SCENARIOS) === ALL_SCENARIOS.length) {
        earnCertificate(dayKey());
      }
    }
    setAnswer(null);
    setAttempt(1);
    setIndex(index + 1);
  };

  return (
    <Screen back="למסך הראשי">
      <View style={styles.progress}>
        <AppText size="small" color={Colors.muted}>{`${title}: שאלה ${index + 1} מתוך ${scenarios.length}`}</AppText>
        <ProgressBar ratio={(index + (isDone ? 1 : 0)) / scenarios.length} />
      </View>
      <View ref={headingRef} {...({ tabIndex: -1 } as object)} style={styles.heading}>
        <AppText heading={1} size="title">{scenario.title}</AppText>
      </View>
      <Question
        key={`${index}-${scenario.id}`}
        scenario={scenario}
        isDone={isDone}
        isLocked={!!answer}
        onAnswer={handleAnswer}
      />
      {answer ? (
        <Feedback
          key={attempt}
          isCorrect={answer.isCorrect}
          canRetry={canRetry}
          text={answer.feedback}
          tip={scenario.tip}
          points={isDone ? POINTS[outcomes[index]] : 0}
          isLast={index === scenarios.length - 1}
          onRetry={() => {
            setAnswer(null);
            setAttempt(2);
            focusElement(headingRef.current);
          }}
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
