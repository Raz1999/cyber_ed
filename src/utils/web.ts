import { Platform } from 'react-native';

const isWeb = Platform.OS === 'web' && typeof window !== 'undefined';

/** Moves keyboard and screen-reader focus, and scrolls the element into view. Web only. */
export function focusElement(node: any) {
  if (!isWeb || typeof node?.focus !== 'function') return;
  node.focus({ preventScroll: true });
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  node.scrollIntoView?.({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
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
