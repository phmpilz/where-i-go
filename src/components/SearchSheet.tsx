import React from 'react';
import { FlatList, Modal, Pressable, SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../theme';
import { categoryLabels } from '../data/venues';
import { Category, Poi } from '../types';

const categories = Object.keys(categoryLabels) as Category[];
export function SearchSheet(props: { visible: boolean; pois: Poi[]; query: string; category?: Category; onQueryChange: (v: string) => void; onCategoryChange: (v?: Category) => void; onSelect: (p: Poi) => void; onClose: () => void }) {
  const filtered = props.pois.filter((p) => `${p.name} ${p.description}`.toLowerCase().includes(props.query.toLowerCase()) && (!props.category || p.category === props.category));
  return <Modal visible={props.visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={props.onClose}>
    <SafeAreaView style={styles.safe}>
      <View style={styles.handle} /><View style={styles.heading}>
        <View><Text style={styles.eyebrow}>EXPLORAR O LOCAL</Text><Text style={styles.title}>Para onde você vai?</Text></View>
        <Pressable onPress={props.onClose} style={styles.close}><MaterialCommunityIcons name="close" size={22} color={colors.ink} /></Pressable>
      </View>
      <View style={styles.search}><MaterialCommunityIcons name="magnify" size={22} color={colors.muted} /><TextInput autoFocus value={props.query} onChangeText={props.onQueryChange} placeholder="Stand, loja, produto ou serviço" placeholderTextColor="#98A2B3" style={styles.input} /></View>
      <FlatList horizontal data={categories} keyExtractor={(i) => i} showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips} renderItem={({ item }) => {
        const active = props.category === item; return <Pressable onPress={() => props.onCategoryChange(active ? undefined : item)} style={[styles.chip, active && styles.chipActive]}><Text style={[styles.chipText, active && styles.chipTextActive]}>{categoryLabels[item]}</Text></Pressable>;
      }} />
      <Text style={styles.count}>{filtered.length} lugares encontrados</Text>
      <FlatList data={filtered} keyExtractor={(i) => i.id} contentContainerStyle={styles.results} ListEmptyComponent={<Text style={styles.empty}>Nenhum lugar por aqui. Tente outro termo ou filtro.</Text>} renderItem={({ item }) => <Pressable onPress={() => props.onSelect(item)} style={styles.result}>
        <View style={[styles.resultIcon, { backgroundColor: `${item.color}22` }]}><MaterialCommunityIcons name="target" size={23} color={item.color} /></View>
        <View style={styles.resultCopy}><Text style={styles.resultName}>{item.name}</Text><Text style={styles.resultDescription}>{item.floor} · {item.description}</Text></View><MaterialCommunityIcons name="chevron-right" size={24} color={colors.muted} />
      </Pressable>} />
    </SafeAreaView>
  </Modal>;
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white }, handle: { width: 44, height: 5, borderRadius: 5, backgroundColor: colors.line, alignSelf: 'center', marginTop: 10 },
  heading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 22, paddingTop: 22, paddingBottom: 18 }, eyebrow: { color: colors.coral, fontWeight: '800', fontSize: 11, letterSpacing: 1.4, marginBottom: 5 }, title: { color: colors.navy, fontWeight: '800', fontSize: 27, letterSpacing: -0.8 },
  close: { width: 42, height: 42, borderRadius: 21, backgroundColor: colors.cream, alignItems: 'center', justifyContent: 'center' }, search: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 22, height: 56, borderRadius: 18, paddingHorizontal: 16, backgroundColor: colors.cream, borderWidth: 1, borderColor: colors.line }, input: { flex: 1, marginLeft: 10, color: colors.ink, fontSize: 15, fontWeight: '600' },
  chips: { paddingHorizontal: 22, gap: 8, paddingVertical: 16 }, chip: { paddingHorizontal: 15, paddingVertical: 9, borderRadius: 999, backgroundColor: colors.cream }, chipActive: { backgroundColor: colors.navy }, chipText: { color: colors.muted, fontWeight: '700', fontSize: 13 }, chipTextActive: { color: colors.white }, count: { marginHorizontal: 22, marginBottom: 4, color: colors.muted, fontSize: 12, fontWeight: '600' },
  results: { padding: 22, paddingTop: 8 }, result: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.line }, resultIcon: { width: 48, height: 48, borderRadius: 16, alignItems: 'center', justifyContent: 'center' }, resultCopy: { flex: 1, marginLeft: 13 }, resultName: { color: colors.ink, fontWeight: '700', fontSize: 16 }, resultDescription: { color: colors.muted, fontSize: 12, marginTop: 3 }, empty: { color: colors.muted, textAlign: 'center', marginTop: 48, lineHeight: 22 },
});
