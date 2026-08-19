import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Line, Path, Polyline, Rect } from 'react-native-svg';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, shadow } from '../theme';
import { Poi, Point } from '../types';

export function IndoorMap({ pois, selectedPoi, route, onSelectPoi }: { pois: Poi[]; selectedPoi?: Poi; route: Point[]; onSelectPoi: (poi: Poi) => void }) {
  const routePoints = route.map((p) => `${p.x},${p.y}`).join(' ');
  return (
    <View style={styles.frame}>
      <Svg width="100%" height="100%" viewBox="0 0 100 100">
        <Rect x="2" y="2" width="96" height="96" rx="7" fill="#EEF1EC" />
        <Path d="M7 18 H39 V8 H61 V18 H93 V93 H7 Z" fill="#FAFAF7" stroke="#DADFD7" strokeWidth="1" />
        <Rect x="10" y="24" width="25" height="19" rx="3" fill="#E9EEE8" /><Rect x="65" y="24" width="25" height="19" rx="3" fill="#E9EEE8" />
        <Rect x="9" y="60" width="24" height="18" rx="3" fill="#E9EEE8" /><Rect x="67" y="60" width="24" height="18" rx="3" fill="#E9EEE8" />
        <Path d="M41 18 H59 V80 H88 M12 52 H88" fill="none" stroke="#D4DAD2" strokeWidth="7" strokeLinecap="round" />
        <Path d="M41 18 H59 V80 H88 M12 52 H88" fill="none" stroke="#F9FAF7" strokeWidth="5" strokeLinecap="round" />
        <Line x1="48" y1="82" x2="48" y2="95" stroke="#C6CEC4" strokeWidth="5" strokeLinecap="round" />
        {routePoints ? <><Polyline points={routePoints} fill="none" stroke={colors.white} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" /><Polyline points={routePoints} fill="none" stroke={colors.route} strokeWidth="3.3" strokeLinecap="round" strokeLinejoin="round" /></> : null}
        <Circle cx="48" cy="86" r="4.8" fill={colors.white} /><Circle cx="48" cy="86" r="3.2" fill={colors.route} /><Circle cx="48" cy="86" r="1.2" fill={colors.white} />
      </Svg>
      <View style={styles.entrance}><Text style={styles.entranceText}>ENTRADA</Text></View>
      {pois.map((poi) => <Pressable key={poi.id} accessibilityRole="button" accessibilityLabel={`${poi.name}. ${poi.description}`} onPress={() => onSelectPoi(poi)} style={[styles.poi, { left: `${poi.x}%`, top: `${poi.y}%` }, selectedPoi?.id === poi.id && styles.selected]}>
        <MaterialCommunityIcons name={poi.category === 'alimentacao' ? 'silverware-fork-knife' : poi.category === 'servico' ? 'information-variant' : 'target'} size={15} color={colors.white} />
      </Pressable>)}
      <View style={styles.you}><Text style={styles.youText}>Você está aqui</Text></View>
    </View>
  );
}
const styles = StyleSheet.create({
  frame: { flex: 1, minHeight: 360, marginHorizontal: 16, borderRadius: 28, overflow: 'hidden', backgroundColor: '#EEF1EC', ...shadow },
  poi: { position: 'absolute', width: 30, height: 30, marginLeft: -15, marginTop: -15, borderRadius: 15, backgroundColor: colors.navy, borderWidth: 3, borderColor: colors.white, alignItems: 'center', justifyContent: 'center' },
  selected: { width: 38, height: 38, marginLeft: -19, marginTop: -19, borderRadius: 19, backgroundColor: colors.coral },
  entrance: { position: 'absolute', bottom: 12, alignSelf: 'center', backgroundColor: colors.white, paddingHorizontal: 9, paddingVertical: 4, borderRadius: 8 },
  entranceText: { color: colors.muted, fontSize: 8, fontWeight: '800', letterSpacing: 1 },
  you: { position: 'absolute', left: '49%', top: '82%', marginLeft: 13, backgroundColor: colors.route, borderRadius: 9, paddingHorizontal: 7, paddingVertical: 4 },
  youText: { color: colors.white, fontWeight: '700', fontSize: 8 },
});
