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
import { guidelines, GUIDELINE_CATEGORIES, Guideline } from '../data/guidelines';

const SOURCE_COLOURS: Record<string, string> = {
  'HSC Guernsey': '#1a5276',
  Practice: '#6a0dad',
  NICE: '#006747',
};

export default function GuidelinesScreen() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return guidelines.filter((g) => {
      const matchesCat = category === 'All' || g.category === category;
      const matchesSearch =
        !q ||
        g.title.toLowerCase().includes(q) ||
        g.source.toLowerCase().includes(q) ||
        (g.notes ?? '').toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [search, category]);

  async function openLink(url: string, title: string) {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      Linking.openURL(url);
    } else {
      Alert.alert('Cannot open link', url);
    }
  }

  function renderItem({ item }: { item: Guideline }) {
    const colour = SOURCE_COLOURS[item.source] ?? '#555';
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => openLink(item.url, item.title)}
        activeOpacity={0.7}
      >
        <View style={styles.cardTop}>
          <View style={[styles.badge, { backgroundColor: colour }]}>
            <Text style={styles.badgeText}>{item.source}</Text>
          </View>
        </View>
        <Text style={styles.cardTitle}>{item.title}</Text>
        {item.notes ? <Text style={styles.notes}>{item.notes}</Text> : null}
        <View style={styles.cardFooter}>
          <Ionicons name="open-outline" size={14} color="#888" />
          <Text style={styles.linkText}>Open guideline</Text>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Guidelines</Text>
      </View>
      <SearchBar value={search} onChangeText={setSearch} placeholder="Search guidelines..." />
      <CategoryPills categories={GUIDELINE_CATEGORIES} selected={category} onSelect={setCategory} />
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        keyboardDismissMode="on-drag"
        ListEmptyComponent={<Text style={styles.empty}>No guidelines found.</Text>}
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
  list: { paddingHorizontal: 16, paddingBottom: 20 },
  card: {
    backgroundColor: '#fafcff',
    borderRadius: 10,
    padding: 14,
    marginVertical: 5,
    borderWidth: 1,
    borderColor: '#e8eef5',
  },
  cardTop: { flexDirection: 'row', marginBottom: 6 },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgeText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  cardTitle: { fontSize: 15, fontWeight: '600', color: '#1a1a1a', lineHeight: 20 },
  notes: { fontSize: 12, color: '#666', marginTop: 4 },
  cardFooter: { flexDirection: 'row', alignItems: 'center', marginTop: 8, gap: 4 },
  linkText: { fontSize: 12, color: '#888' },
  empty: { color: '#aaa', textAlign: 'center', marginTop: 40, fontSize: 15 },
});
