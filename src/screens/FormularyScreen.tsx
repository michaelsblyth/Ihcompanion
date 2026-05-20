import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Linking,
  StyleSheet,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import SearchBar from '../components/SearchBar';
import CategoryPills from '../components/CategoryPills';
import {
  formulary,
  DRUG_CLASSES,
  STATUS_COLOURS,
  FormularyEntry,
  FormularyStatus,
} from '../data/formulary';

const STATUS_ICONS: Record<FormularyStatus, string> = {
  Preferred: 'checkmark-circle',
  Restricted: 'warning',
  'Specialist only': 'medical',
  'Non-formulary': 'close-circle',
};

export default function FormularyScreen() {
  const [search, setSearch] = useState('');
  const [drugClass, setDrugClass] = useState('All');

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return formulary.filter((f) => {
      const matchesClass = drugClass === 'All' || f.class === drugClass;
      const matchesSearch =
        !q ||
        f.drug.toLowerCase().includes(q) ||
        f.class.toLowerCase().includes(q) ||
        (f.notes ?? '').toLowerCase().includes(q) ||
        f.status.toLowerCase().includes(q);
      return matchesClass && matchesSearch;
    });
  }, [search, drugClass]);

  async function openBnf(url: string) {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      Linking.openURL(url);
    } else {
      Alert.alert('Cannot open link', url);
    }
  }

  function renderItem({ item }: { item: FormularyEntry }) {
    const colour = STATUS_COLOURS[item.status];
    const icon = STATUS_ICONS[item.status] as any;
    return (
      <View style={styles.card}>
        <View style={styles.cardLeft}>
          <Text style={styles.drugName}>{item.drug}</Text>
          <Text style={styles.drugClass}>{item.class}</Text>
          {item.notes ? <Text style={styles.notes}>{item.notes}</Text> : null}
        </View>
        <View style={styles.cardRight}>
          <View style={[styles.statusBadge, { backgroundColor: colour + '18', borderColor: colour }]}>
            <Ionicons name={icon} size={14} color={colour} />
            <Text style={[styles.statusText, { color: colour }]}>{item.status}</Text>
          </View>
          <TouchableOpacity style={styles.bnfBtn} onPress={() => openBnf(item.bnfUrl)}>
            <Text style={styles.bnfText}>BNF</Text>
            <Ionicons name="open-outline" size={11} color="#1a5276" />
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Local Formulary</Text>
      </View>
      <SearchBar value={search} onChangeText={setSearch} placeholder="Search drug or class..." />
      <CategoryPills categories={DRUG_CLASSES} selected={drugClass} onSelect={setDrugClass} />

      {/* Legend */}
      <View style={styles.legend}>
        {(Object.keys(STATUS_COLOURS) as FormularyStatus[]).map((s) => (
          <View key={s} style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: STATUS_COLOURS[s] }]} />
            <Text style={styles.legendLabel}>{s}</Text>
          </View>
        ))}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        keyboardDismissMode="on-drag"
        ListEmptyComponent={<Text style={styles.empty}>No drugs found.</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  header: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: { fontSize: 22, fontWeight: '700', color: '#1a5276' },
  legend: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    paddingBottom: 4,
    gap: 10,
  },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  legendDot: { width: 8, height: 8, borderRadius: 4 },
  legendLabel: { fontSize: 11, color: '#555' },
  list: { paddingHorizontal: 16, paddingBottom: 20 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e0e0e0',
    gap: 8,
  },
  cardLeft: { flex: 1 },
  drugName: { fontSize: 15, fontWeight: '600', color: '#1a1a1a' },
  drugClass: { fontSize: 12, color: '#888', marginTop: 1 },
  notes: { fontSize: 12, color: '#555', marginTop: 3, fontStyle: 'italic' },
  cardRight: { alignItems: 'flex-end', gap: 6 },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
    gap: 3,
  },
  statusText: { fontSize: 11, fontWeight: '600' },
  bnfBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    backgroundColor: '#eaf2fb',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  bnfText: { fontSize: 11, color: '#1a5276', fontWeight: '700' },
  empty: { color: '#aaa', textAlign: 'center', marginTop: 40, fontSize: 15 },
});
