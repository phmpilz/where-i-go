import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { colors } from '../theme';

export function TargetMark({ size = 52 }: { size?: number }) {
  return <Svg width={size} height={size} viewBox="0 0 100 100">
    <Path d="M57 12 A39 39 0 0 1 88 43 M88 57 A39 39 0 0 1 57 88 M43 88 A39 39 0 0 1 12 57 M12 43 A39 39 0 0 1 43 12" fill="none" stroke={colors.mint} strokeWidth="12" strokeLinecap="round" />
    <Circle cx="50" cy="50" r="12" fill={colors.coral} />
  </Svg>;
}

export function BrandMark({ compact = false }: { compact?: boolean }) {
  const size = compact ? 40 : 52;
  return (
    <View style={styles.row}>
      <View style={[styles.mark, { width: size, height: size, borderRadius: compact ? 13 : 17 }]}>
        <TargetMark size={size * 0.7} />
      </View>
      {!compact && <Text style={styles.wordmark}>Where i <Text style={styles.accent}>go?</Text></Text>}
    </View>
  );
}
const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  mark: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#112143', borderWidth: 1, borderColor: '#FFFFFF15' },
  wordmark: { color: colors.white, fontSize: 26, fontWeight: '800', letterSpacing: -1 }, accent: { color: colors.mint },
});
