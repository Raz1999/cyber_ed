import React, { useState } from 'react';
import OptionCard from '../components/OptionCard';
import { shuffle } from '../game/rounds';
import { ChoiceOption } from '../types/scenario';

interface Props {
  options: ChoiceOption[];
  /** Called with the number of wrong picks so far. */
  onWrong: (option: ChoiceOption, wrongCount: number) => void;
  onRight: (option: ChoiceOption, wrongCount: number) => void;
  /** After this many wrong picks the right answer is shown. */
  maxWrong: number;
  isDone: boolean;
}

/** One right answer. A wrong pick explains itself on the spot, and the rest stay open. */
export default function OptionList({ options, onWrong, onRight, maxWrong, isDone }: Props) {
  const [shuffled] = useState(() => shuffle(options));
  const [wrong, setWrong] = useState<ChoiceOption[]>([]);
  const [solved, setSolved] = useState(false);
  const over = isDone || solved || wrong.length >= maxWrong;
  return (
    <>
      {shuffled.map(option => {
        const isWrong = wrong.includes(option);
        return (
          <OptionCard
            key={option.text}
            text={option.text}
            state={isWrong ? 'wrong' : over && option.isCorrect ? 'right' : 'open'}
            note={isWrong ? option.feedback : undefined}
            disabled={over || isWrong}
            onPress={() => {
              if (option.isCorrect) {
                setSolved(true);
                onRight(option, wrong.length);
              } else {
                setWrong([...wrong, option]);
                onWrong(option, wrong.length + 1);
              }
            }}
          />
        );
      })}
    </>
  );
}
