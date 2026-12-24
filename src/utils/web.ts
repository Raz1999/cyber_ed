import { Platform } from 'react-native';

const isWeb = Platform.OS === 'web' && typeof window !== 'undefined';

export const prefersReducedMotion = () =>
  isWeb && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** Moves keyboard and screen-reader focus, and scrolls the element into view. Web only. */
export function focusElement(node: any) {
  if (!isWeb || typeof node?.focus !== 'function') return;
  node.focus({ preventScroll: true });
  node.scrollIntoView?.({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
}

function hebrewVoice() {
  if (!isWeb || !window.speechSynthesis) return undefined;
  return window.speechSynthesis.getVoices().find(v => /^(he|iw)/i.test(v.lang));
}

export const canSpeak = () => hebrewVoice() !== undefined;

/** Voices load late in some browsers. Returns an unsubscribe function. */
export function onVoicesReady(callback: () => void): () => void {
  if (!isWeb || !window.speechSynthesis?.addEventListener) return () => {};
  window.speechSynthesis.addEventListener('voiceschanged', callback);
  return () => window.speechSynthesis.removeEventListener('voiceschanged', callback);
}

export function speak(text: string, onEnd: () => void) {
  const voice = hebrewVoice();
  if (!voice) return onEnd();
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.voice = voice;
  utterance.lang = voice.lang;
  utterance.rate = 0.9;
  utterance.onend = onEnd;
  utterance.onerror = onEnd;
  window.speechSynthesis.speak(utterance);
}

export function stopSpeaking() {
  if (isWeb) window.speechSynthesis?.cancel();
}

const TUNES = { good: [523, 784], oops: [262, 220], win: [523, 659, 784, 1047] };
let audio: AudioContext | undefined;

/** Short, soft notes made in the browser, so there are no sound files to load. */
export function playTune(tune: keyof typeof TUNES) {
  if (!isWeb || !window.AudioContext) return;
  audio ??= new AudioContext();
  void audio.resume();
  TUNES[tune].forEach((frequency, i) => {
    const start = audio!.currentTime + i * 0.12;
    const note = audio!.createOscillator();
    const volume = audio!.createGain();
    note.type = 'triangle';
    note.frequency.value = frequency;
    volume.gain.setValueAtTime(0.0001, start);
    volume.gain.exponentialRampToValueAtTime(0.12, start + 0.02);
    volume.gain.exponentialRampToValueAtTime(0.0001, start + 0.28);
    note.connect(volume).connect(audio!.destination);
    note.start(start);
    note.stop(start + 0.3);
  });
}
