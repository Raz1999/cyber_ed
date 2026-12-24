import { Colors as C } from '../src/theme';

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map(i => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// 4.5:1 is the WCAG AA minimum. Older eyes need more, so text here is held to 6:1.
it.each([
  ['ink on page', C.ink, C.page],
  ['ink on gold', C.ink, C.gold],
  ['ink on goldSoft', C.ink, C.goldSoft],
  ['ink on successSoft', C.ink, C.successSoft],
  ['ink on dangerSoft', C.ink, C.dangerSoft],
  ['muted on page', C.muted, C.page],
  ['muted on primarySoft', C.muted, C.primarySoft],
  ['white on night', C.surface, C.night],
  ['onNight on night', C.onNight, C.night],
  ['gold on night', C.gold, C.night],
  ['ink on foxSoft', C.ink, C.foxSoft],
  ['link on surface', C.link, C.surface],
  ['link on sms bubble', C.link, C.smsBubble],
  ['muted on sms bubble', C.muted, C.smsBubble],
  ['muted on my bubble', C.muted, C.chatMine],
  ['white on chat header', C.surface, C.chatHeader],
  ['white on primary', C.surface, C.primary],
  ['primary on page', C.primary, C.page],
  ['primary on primarySoft', C.primary, C.primarySoft],
  ['success on successSoft', C.success, C.successSoft],
  ['danger on dangerSoft', C.danger, C.dangerSoft],
])('text: %s', (_, fg, bg) => expect(contrast(fg, bg)).toBeGreaterThanOrEqual(6));

it.each([
  ['control on surface', C.control, C.surface],
  ['fox on night', C.fox, C.night],
  ['fox on page', C.fox, C.page],
  ['control on page', C.control, C.page],
])('borders: %s', (_, fg, bg) => expect(contrast(fg, bg)).toBeGreaterThanOrEqual(3));
