import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { palette } from './theme';
/**
 * HeatShield mark: a sun rising over a shade line. Fill 0 to 1 raises
 * the sun along its arc. Also the refresh motif: while a refresh runs
 * the sun climbs, and when data returns it settles.
 */
export function LoopMark({ size = 44, fill = 0 }: { size?: number; fill?: number }) {
  const level = Math.min(1, Math.max(0, fill));
  const cx = 24; const cy = 30 - level * 12;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} viewBox="0 0 48 48">
        <Path d="M6 38 A 20 20 0 0 1 42 38" fill="none" stroke={palette.tealSoft} strokeWidth={4} strokeLinecap="round" />
        <Circle cx={cx} cy={cy} r={7} fill={palette.marigold} stroke={palette.coral} strokeWidth={3} />
        <Path d="M6 42 L42 42" stroke={palette.teal} strokeWidth={4} strokeLinecap="round" />
      </Svg>
    </View>
  );
}
export const BasketMark = LoopMark;
export const RadarMark = LoopMark;
export const SproutMark = LoopMark;
