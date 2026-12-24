import React, { useEffect, useState } from 'react';
import { canSpeak, onVoicesReady, speak, stopSpeaking } from '../utils/web';
import Button from './Button';

/** Reads the text aloud. Hidden on devices that have no Hebrew voice. */
export default function ReadAloud({ text }: { text: string }) {
  const [available, setAvailable] = useState(canSpeak);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => onVoicesReady(() => setAvailable(canSpeak())), []);
  useEffect(() => {
    setSpeaking(false);
    return stopSpeaking;
  }, [text]);

  if (!available) return null;
  return (
    <Button
      variant="outline"
      icon={speaking ? 'square' : 'volume-2'}
      label={speaking ? 'להפסיק הקראה' : 'להקריא לי'}
      onPress={() => {
        if (speaking) {
          stopSpeaking();
          setSpeaking(false);
        } else {
          setSpeaking(true);
          speak(text, () => setSpeaking(false));
        }
      }}
    />
  );
}
