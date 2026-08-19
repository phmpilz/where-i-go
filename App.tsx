import React, { useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as Location from 'expo-location';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { BrandMark, TargetMark } from './src/components/BrandMark';
import { IndoorMap } from './src/components/IndoorMap';
import { SearchSheet } from './src/components/SearchSheet';
import { venues } from './src/data/venues';
import { colors, shadow } from './src/theme';
import { Category, Poi, Venue } from './src/types';
import { haversineMeters, routeDistanceMeters, shortestPath } from './src/utils/routing';

type Phase = 'welcome' | 'locating' | 'map';

function Welcome({ phase, onLocate, onDemo }: { phase: Phase; onLocate: () => void; onDemo: () => void }) {
  return <LinearGradient colors={[colors.navy, '#122B4D']} style={styles.welcome}>
    <SafeAreaView style={styles.welcomeSafe} edges={['top', 'bottom']}>
      <BrandMark />
      <View style={styles.heroArt}>
        <View style={styles.heroTarget}><TargetMark size={184} /></View>
        <View style={[styles.floatCard, styles.floatOne]}><MaterialCommunityIcons name="storefront-outline" size={18} color={colors.coral} /><Text style={styles.floatText}>Stand 42</Text></View>
        <View style={[styles.floatCard, styles.floatTwo]}><MaterialCommunityIcons name="walk" size={18} color={colors.route} /><Text style={styles.floatText}>2 min</Text></View>
      </View>
      <View><Text style={styles.heroEyebrow}>SEU GUIA, LÁ DENTRO.</Text><Text style={styles.heroTitle}>Chegue a qualquer lugar sem se perder.</Text><Text style={styles.heroBody}>Encontre lojas, stands, produtos e serviços. A gente mostra o melhor caminho, passo a passo.</Text></View>
      <View style={styles.actions}>
        <Pressable onPress={onLocate} disabled={phase === 'locating'} style={styles.primaryButton}>{phase === 'locating' ? <ActivityIndicator color={colors.navy} /> : <MaterialCommunityIcons name="crosshairs-gps" size={21} color={colors.navy} />}<Text style={styles.primaryText}>{phase === 'locating' ? 'Encontrando seu local…' : 'Usar minha localização'}</Text></Pressable>
        <Pressable onPress={onDemo} style={styles.demoButton}><Text style={styles.demoText}>Explorar uma demonstração</Text><MaterialCommunityIcons name="arrow-right" size={18} color={colors.white} /></Pressable>
        <Text style={styles.privacy}>Sua localização é usada apenas enquanto o app está aberto.</Text>
      </View>
    </SafeAreaView>
  </LinearGradient>;
}

function MapScreen({ initialVenue }: { initialVenue: Venue }) {
  const [venue, setVenue] = useState(initialVenue); const [floor, setFloor] = useState(initialVenue.floors[0]);
  const [selected, setSelected] = useState<Poi>(); const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState(''); const [category, setCategory] = useState<Category>();
  const route = useMemo(() => selected ? shortestPath(venue.routeNodes, 'entrance', selected.nodeId) : [], [selected, venue]);
  const meters = routeDistanceMeters(route); const minutes = Math.max(1, Math.ceil(meters / 70));
  const selectPoi = (poi: Poi) => { setSelected(poi); setFloor(poi.floor); setSearchOpen(false); };
  const switchVenue = () => { const next = venues[(venues.findIndex((v) => v.id === venue.id) + 1) % venues.length]; setVenue(next); setFloor(next.floors[0]); setSelected(undefined); };
  return <View style={styles.app}><StatusBar style="light" />
    <LinearGradient colors={[colors.navy, colors.navySoft]} style={styles.header}><SafeAreaView edges={['top']}>
      <View style={styles.headerTop}><BrandMark compact /><Pressable style={styles.avatar} accessibilityLabel="Perfil"><Text style={styles.avatarText}>PH</Text></Pressable></View>
      <Pressable onPress={switchVenue} style={styles.venuePicker}><View style={styles.liveDot} /><View style={styles.venueCopy}><Text style={styles.detected}>LOCAL DETECTADO</Text><Text style={styles.venueName}>{venue.name}</Text></View><MaterialCommunityIcons name="chevron-down" size={22} color={colors.white} /></Pressable>
      <Pressable onPress={() => setSearchOpen(true)} style={styles.quickSearch}><MaterialCommunityIcons name="magnify" size={22} color={colors.muted} /><Text style={styles.quickSearchText}>O que você está procurando?</Text><View style={styles.filter}><MaterialCommunityIcons name="tune-variant" size={18} color={colors.navy} /></View></Pressable>
    </SafeAreaView></LinearGradient>
    <View style={styles.mapBody}><View style={styles.toolbar}><ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.floorTabs}>{venue.floors.map((item) => <Pressable key={item} onPress={() => setFloor(item)} style={[styles.floorTab, floor === item && styles.floorTabActive]}><Text style={[styles.floorText, floor === item && styles.floorTextActive]}>{item}</Text></Pressable>)}</ScrollView><Pressable style={styles.recenter}><MaterialCommunityIcons name="crosshairs-gps" size={20} color={colors.route} /></Pressable></View>
      <IndoorMap pois={venue.pois.filter((poi) => poi.floor === floor)} selectedPoi={selected} route={route} onSelectPoi={setSelected} />
    </View>
    {selected ? <View style={styles.routeCard}><View style={styles.routeHead}><View style={[styles.routeIcon, { backgroundColor: `${selected.color}22` }]}><MaterialCommunityIcons name="target" size={25} color={selected.color} /></View><View style={styles.routeTitleWrap}><Text style={styles.routeEyebrow}>ROTA ATIVA · {floor.toUpperCase()}</Text><Text style={styles.routeTitle} numberOfLines={1}>{selected.name}</Text></View><Pressable onPress={() => setSelected(undefined)}><MaterialCommunityIcons name="close" size={22} color={colors.muted} /></Pressable></View><View style={styles.instruction}><View style={styles.turnIcon}><MaterialCommunityIcons name="arrow-up" size={27} color={colors.white} /></View><View style={styles.instructionCopy}><Text style={styles.instructionTitle}>Siga em frente pelo corredor central</Text><Text style={styles.instructionMeta}>{meters} m · cerca de {minutes} min caminhando</Text></View></View></View>
    : <View style={styles.hint}><MaterialCommunityIcons name="gesture-tap" size={20} color={colors.coral} /><Text style={styles.hintText}>Toque em um ponto ou pesquise para iniciar uma rota.</Text></View>}
    <SearchSheet visible={searchOpen} pois={venue.pois} query={query} category={category} onQueryChange={setQuery} onCategoryChange={setCategory} onSelect={selectPoi} onClose={() => setSearchOpen(false)} />
  </View>;
}

export default function App() {
  const [phase, setPhase] = useState<Phase>('welcome'); const [venue, setVenue] = useState(venues[0]);
  const locate = async () => { setPhase('locating'); try { const p = await Location.requestForegroundPermissionsAsync(); if (p.status === 'granted') { const position = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced }); const nearby = venues.find((v) => haversineMeters(position.coords.latitude, position.coords.longitude, v.latitude, v.longitude) <= v.radiusMeters); if (nearby) setVenue(nearby); } } catch {} finally { setPhase('map'); } };
  return <SafeAreaProvider>{phase === 'map' ? <MapScreen initialVenue={venue} /> : <Welcome phase={phase} onLocate={locate} onDemo={() => setPhase('map')} />}</SafeAreaProvider>;
}

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: colors.cream }, welcome: { flex: 1 }, welcomeSafe: { flex: 1, paddingHorizontal: 24, paddingTop: 14, paddingBottom: 8, justifyContent: 'space-between' },
  heroArt: { height: 230, alignItems: 'center', justifyContent: 'center', marginVertical: 4 }, heroTarget: { width: 202, height: 202, borderRadius: 101, alignItems: 'center', justifyContent: 'center', backgroundColor: '#0D1D3C', borderWidth: 1, borderColor: '#FFFFFF12' },
  floatCard: { position: 'absolute', flexDirection: 'row', gap: 6, alignItems: 'center', backgroundColor: colors.white, borderRadius: 14, paddingHorizontal: 12, paddingVertical: 10, ...shadow }, floatOne: { left: 6, top: 32, transform: [{ rotate: '-4deg' }] }, floatTwo: { right: 3, bottom: 28, transform: [{ rotate: '3deg' }] }, floatText: { color: colors.ink, fontSize: 12, fontWeight: '800' },
  heroEyebrow: { color: colors.mint, fontSize: 12, fontWeight: '800', letterSpacing: 2, marginBottom: 10 }, heroTitle: { color: colors.white, fontSize: 35, lineHeight: 40, fontWeight: '800', letterSpacing: -1.2 }, heroBody: { color: '#B8C4D8', fontSize: 15, lineHeight: 23, marginTop: 13, maxWidth: 350 }, actions: { gap: 10, marginTop: 18 }, primaryButton: { height: 58, borderRadius: 18, flexDirection: 'row', gap: 9, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.mint }, primaryText: { color: colors.navy, fontWeight: '800', fontSize: 15 }, demoButton: { height: 48, flexDirection: 'row', gap: 8, alignItems: 'center', justifyContent: 'center' }, demoText: { color: colors.white, fontWeight: '700', fontSize: 14 }, privacy: { color: '#8190A9', fontSize: 10, textAlign: 'center', marginTop: -3 },
  header: { paddingHorizontal: 16, paddingBottom: 28, zIndex: 2 }, headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 8, paddingBottom: 12 }, avatar: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF18', borderWidth: 1, borderColor: '#FFFFFF22' }, avatarText: { color: colors.white, fontWeight: '800', fontSize: 12 }, venuePicker: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 }, liveDot: { width: 9, height: 9, borderRadius: 5, backgroundColor: colors.mint, marginRight: 10 }, venueCopy: { flex: 1 }, detected: { color: '#91A0B8', fontSize: 9, fontWeight: '800', letterSpacing: 1.4 }, venueName: { color: colors.white, fontSize: 19, fontWeight: '800', marginTop: 2 },
  quickSearch: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.white, borderRadius: 18, height: 56, paddingLeft: 15, paddingRight: 8, ...shadow }, quickSearchText: { flex: 1, marginLeft: 9, color: colors.muted, fontSize: 14, fontWeight: '600' }, filter: { width: 40, height: 40, borderRadius: 13, backgroundColor: '#DDF8EB', alignItems: 'center', justifyContent: 'center' },
  mapBody: { flex: 1, marginTop: -15, paddingTop: 18 }, toolbar: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, marginBottom: 10 }, floorTabs: { gap: 7, paddingRight: 12 }, floorTab: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 999, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.line }, floorTabActive: { backgroundColor: colors.navy, borderColor: colors.navy }, floorText: { color: colors.muted, fontSize: 12, fontWeight: '700' }, floorTextActive: { color: colors.white }, recenter: { marginLeft: 'auto', width: 38, height: 38, borderRadius: 19, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center', ...shadow },
  routeCard: { margin: 16, marginTop: 12, borderRadius: 26, backgroundColor: colors.white, padding: 16, ...shadow }, routeHead: { flexDirection: 'row', alignItems: 'center' }, routeIcon: { width: 44, height: 44, borderRadius: 15, alignItems: 'center', justifyContent: 'center' }, routeTitleWrap: { flex: 1, marginLeft: 11 }, routeEyebrow: { color: colors.route, fontWeight: '800', fontSize: 9, letterSpacing: 1 }, routeTitle: { color: colors.ink, fontWeight: '800', fontSize: 17, marginTop: 3 }, instruction: { marginTop: 13, borderRadius: 17, backgroundColor: colors.navy, padding: 12, flexDirection: 'row', alignItems: 'center' }, turnIcon: { width: 42, height: 42, borderRadius: 14, backgroundColor: colors.route, alignItems: 'center', justifyContent: 'center' }, instructionCopy: { flex: 1, marginLeft: 11 }, instructionTitle: { color: colors.white, fontWeight: '700', fontSize: 13 }, instructionMeta: { color: '#AEBAD0', fontSize: 11, marginTop: 3 },
  hint: { flexDirection: 'row', alignItems: 'center', gap: 9, margin: 16, marginTop: 12, paddingHorizontal: 16, minHeight: 52, borderRadius: 18, backgroundColor: colors.white, ...shadow }, hintText: { color: colors.muted, fontSize: 12, fontWeight: '600', flex: 1 },
});
