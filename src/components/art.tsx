import React, { useState } from 'react';
import { View } from 'react-native';
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';
import { ChapterId } from '../types/scenario';

/** All drawings are decorative and hidden from screen readers. */
const Art = ({ children, size, box = '0 0 100 100' }: { children: React.ReactNode; size: number; box?: string }) => (
  <View aria-hidden>
    <Svg width={size} height={size} viewBox={box}>{children}</Svg>
  </View>
);

export type Mood = 'calm' | 'happy' | 'think';

/** The owl: the player's partner. */
export function Owl({ size = 72, mood = 'calm' }: { size?: number; mood?: Mood }) {
  const pupilY = mood === 'think' ? 42 : 47;
  return (
    <Art size={size}>
      <Path d="M22 40 C22 20 78 20 78 40 L80 70 C80 90 66 96 50 96 C34 96 20 90 20 70 Z" fill="#7A5638" />
      <Ellipse cx="50" cy="76" rx="19" ry="18" fill="#F0DDBF" />
      <Path d="M43 70 l3.5 4 l3.5 -4 M50 70 l3.5 4 l3.5 -4 M46 79 l4 4 l4 -4" stroke="#B98F62" strokeWidth="2" fill="none" />
      <Path d="M21 52 C10 62 12 80 22 86 C26 74 26 62 21 52 Z M79 52 C90 62 88 80 78 86 C74 74 74 62 79 52 Z" fill="#5E3F27" />
      <Circle cx="37" cy="46" r="14" fill="#FFF8EA" />
      <Circle cx="63" cy="46" r="14" fill="#FFF8EA" />
      {mood === 'happy' ? (
        <Path d="M29 48 Q37 37 45 48 M55 48 Q63 37 71 48" stroke="#14263D" strokeWidth="4" fill="none" strokeLinecap="round" />
      ) : (
        <G>
          <Circle cx="38" cy={pupilY} r="7" fill="#14263D" />
          <Circle cx="62" cy={pupilY} r="7" fill="#14263D" />
          <Circle cx="40.5" cy={pupilY - 2.5} r="2.3" fill="#FFFFFF" />
          <Circle cx="64.5" cy={pupilY - 2.5} r="2.3" fill="#FFFFFF" />
        </G>
      )}
      <Path d="M45 55 L55 55 L50 64 Z" fill="#FFB020" />
      <Path d="M17 29 Q50 15 83 29 Q50 37 17 29 Z" fill="#0A4A8F" />
      <Path d="M28 26 Q30 5 50 5 Q70 5 72 26 Q50 18 28 26 Z" fill="#0F5CAF" />
      <Path d="M28 26 Q50 17 72 26 L72 21 Q50 12 28.5 21 Z" fill="#FFC83D" />
    </Art>
  );
}

const Hat = ({ chapter }: { chapter?: ChapterId }) => {
  switch (chapter) {
    case 'messages':
      return (
        <G>
          <Path d="M25 27 Q28 9 50 9 Q72 9 75 27 Z" fill="#C0392B" />
          <Path d="M21 27 Q50 19 79 27 Q50 36 21 27 Z" fill="#7E1F16" />
          <Rect x="42" y="13" width="16" height="10" rx="1.5" fill="#FFF" />
          <Path d="M42 14 L50 19 L58 14" stroke="#C0392B" strokeWidth="1.5" fill="none" />
        </G>
      );
    case 'phone':
      return (
        <G>
          <Path d="M20 50 C16 8 84 8 80 50" stroke="#9DB7D5" strokeWidth="5" fill="none" />
          <Rect x="13" y="44" width="12" height="20" rx="5" fill="#9DB7D5" />
          <Rect x="75" y="44" width="12" height="20" rx="5" fill="#9DB7D5" />
          <Path d="M19 64 Q22 86 42 87" stroke="#9DB7D5" strokeWidth="3" fill="none" />
          <Circle cx="43" cy="87" r="4" fill="#9DB7D5" />
        </G>
      );
    case 'shopping':
      return (
        <G>
          <Path d="M28 25 Q30 11 50 11 Q70 11 72 25 Z" fill="#14603A" />
          <Path d="M22 26 Q50 18 78 26 L84 32 Q50 24 16 32 Z" fill="#0D4428" />
          <Path d="M72 78 L88 72 L95 84 L79 91 Z" fill="#FFC83D" />
          <Circle cx="89" cy="78" r="1.8" fill="#14263D" />
        </G>
      );
    case 'people':
      return (
        <G>
          <Path d="M50 88 L36 81 L36 96 Z M50 88 L64 81 L64 96 Z" fill="#B2285C" />
          <Circle cx="50" cy="88" r="4" fill="#7F1840" />
          <Path d="M72 24 c-5 -8 -14 0 0 9 c14 -9 5 -17 0 -9" fill="#D6336C" />
        </G>
      );
    default:
      return null;
  }
};

/** The fox: always the same scammer, in a different disguise for every chapter. */
export function Fox({ size = 96, chapter, defeated = false }: { size?: number; chapter?: ChapterId; defeated?: boolean }) {
  return (
    <Art size={size}>
      <Path d="M18 42 L20 8 L44 26 Z M82 42 L80 8 L56 26 Z" fill="#D9641E" />
      <Path d="M23 32 L24 17 L35 26 Z M77 32 L76 17 L65 26 Z" fill="#5B2A12" />
      <Path d="M16 46 C16 24 84 24 84 46 C84 62 66 82 50 86 C34 82 16 62 16 46 Z" fill="#E8742A" />
      <Path d="M16 48 C24 50 38 54 44 68 Q47 76 50 86 C34 82 17 64 16 48 Z M84 48 C76 50 62 54 56 68 Q53 76 50 86 C66 82 83 64 84 48 Z" fill="#FFF3E3" />
      <Path d="M20 42 Q35 34 50 43 Q65 34 80 42 Q79 57 65 56 Q54 55 50 48 Q46 55 35 56 Q21 57 20 42 Z" fill="#23303F" />
      {defeated ? (
        <Path d="M30 43 l9 8 m0 -8 l-9 8 M61 43 l9 8 m0 -8 l-9 8" stroke="#FFC83D" strokeWidth="3" strokeLinecap="round" />
      ) : (
        <G>
          <Path d="M27 44 Q35 42 43 50 Q33 54 27 44 Z M73 44 Q65 42 57 50 Q67 54 73 44 Z" fill="#FFC83D" />
          <Circle cx="35.5" cy="47.5" r="2.2" fill="#14263D" />
          <Circle cx="64.5" cy="47.5" r="2.2" fill="#14263D" />
        </G>
      )}
      <Ellipse cx="50" cy="71" rx="6" ry="4.5" fill="#14263D" />
      <Path d={defeated ? 'M42 82 Q50 76 58 82' : 'M40 78 Q50 85 62 76'} stroke="#14263D" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <Hat chapter={chapter} />
    </Art>
  );
}

// [x, width, height, colour] of each building; windows are laid out inside.
const BUILDINGS: [number, number, number, string][] = [
  [6, 58, 70, '#1D4271'], [70, 46, 98, '#24507F'], [122, 64, 62, '#1D4271'],
  [192, 46, 108, '#24507F'], [244, 60, 76, '#1D4271'], [310, 46, 92, '#24507F'], [362, 34, 58, '#1D4271'],
];
const WINDOWS = BUILDINGS.flatMap(([x, w, h]) => {
  const columns = Math.floor((w - 6) / 14);
  const rows = Math.floor((h - 10) / 20);
  const margin = (w - columns * 14 + 5) / 2;
  return Array.from({ length: columns * rows }, (_, i) => ({
    x: x + margin + (i % columns) * 14,
    y: 150 - h + 10 + Math.floor(i / columns) * 20,
  }));
});
// A fixed, scattered order, so that light spreads over the whole street.
const LIGHTING_ORDER = WINDOWS.map((_, i) => (i * 23) % WINDOWS.length);

const SKY = [[30, 20], [95, 34], [150, 14], [172, 58], [250, 26], [288, 48], [388, 22], [140, 44]];

/**
 * The neighbourhood at night: the more cases are solved, the more windows light up.
 * Wide screens get a longer street rather than larger houses.
 */
export function Town({ ratio }: { ratio: number }) {
  const [width, setWidth] = useState(400);
  const lit = new Set(LIGHTING_ORDER.slice(0, Math.round(ratio * WINDOWS.length)));
  const blocks = Array.from({ length: Math.max(1, Math.ceil(width / 400)) }, (_, i) => i * 400);
  return (
    <View aria-hidden style={{ width: '100%', height: 150 }} onLayout={e => setWidth(e.nativeEvent.layout.width)}>
      <Svg width="100%" height="100%" viewBox={`0 0 ${blocks.length * 400} 150`} preserveAspectRatio="xMidYMax slice">
        {blocks.map(offset => (
          <G key={offset} x={offset}>
            {SKY.map(([x, y]) => <Circle key={x} cx={x} cy={y} r="1.5" fill="#DCE8F6" />)}
            {offset === 0 && (
              <G>
                <Circle cx="338" cy="28" r="17" fill="#FFE9AE" />
                <Circle cx="331" cy="24" r="14" fill="#0B2342" />
              </G>
            )}
            {BUILDINGS.map(([x, w, h, fill]) => (
              <G key={x}>
                <Path d={`M${x - 3} ${150 - h} L${x + w / 2} ${150 - h - 14} L${x + w + 3} ${150 - h} Z`} fill="#0E2C52" />
                <Rect x={x} y={150 - h} width={w} height={h} fill={fill} />
              </G>
            ))}
            {WINDOWS.map((p, i) => (
              <Rect key={i} x={p.x} y={p.y} width="9" height="12" rx="1.5" fill={lit.has(i) ? '#FFC83D' : '#0E2C52'} />
            ))}
          </G>
        ))}
      </Svg>
    </View>
  );
}
