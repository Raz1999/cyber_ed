import React from 'react';
import AppText from '../components/AppText';
import MessageView from '../components/MessageView';
import { SpotScenario } from '../types/scenario';
import { QuestionProps } from './types';

export default function SpotQuestion({ scenario, isDone, isLocked, onAnswer }: QuestionProps<SpotScenario>) {
  return (
    <>
      <AppText bold size="lead">{scenario.task}</AppText>
      <MessageView
        message={scenario.message}
        reveal={isDone}
        onPressPart={
          isLocked
            ? undefined
            : flag => onAnswer({ isCorrect: !!flag, feedback: flag ?? scenario.missed })
        }
      />
    </>
  );
}
