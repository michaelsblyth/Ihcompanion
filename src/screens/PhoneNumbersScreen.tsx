import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Linking,
  StyleSheet,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import SearchBar from '../components/SearchBar';
import CategoryPills from '../components/CategoryPills';
import { phoneNumbers, CATEGORIES, PhoneEntry } from '../data/phoneNumbers';

export default function PhoneNumbersScreen() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return phoneNumbers.filter((p) => {
      const matchesCat = category === 'All' || p.category === category;
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.number.includes(q) ||
        (p.notes ?? '').toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [search, category]);

  function dial(number: string) {
    const url = `tel:${number.replace(/\s/g, '')}`;
    Linking.openURL(url);
  }

  function renderItem({ item }: { item: PhoneEntry }) {
    return (
      <TouchableOpacity style={styles.card} onPress={() => dial(item.number)} activeOpacity={0.7}>
        <View style={styles.cardLeft}>
          <Text style={styles.name}>{item.name}</Text>
          {item.notes ? <Text style={styles.notes}>{item.notes}</Text> : null}
          <Text style={styles.number}>{item.number}</Text>
        </View>
        <View style={styles.callBtn}>
          <Ionicons name="call" size={22} color="#1a5276" />
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Phone Directory</Text>
      </View>
      <SearchBar value={search} onChangeText={setSearch} placeholder="Search name or number..." />
      <CategoryPills categories={CATEGORIES} selected={category} onSelect={setCategory} />
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        keyboardDismissMode="on-drag"
        ListEmptyComponent={<Text style={styles.empty}>No results found.</Text>}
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
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e0e0e0',
  },
  cardLeft: { flex: 1 },
  name: { fontSize: 15, fontWeight: '600', color: '#1a1a1a' },
  notes: { fontSize: 12, color: '#888', marginTop: 1 },
  number: { fontSize: 14, color: '#1a5276', marginTop: 3, fontWeight: '500' },
  callBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#eaf2fb',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  empty: { color: '#aaa', textAlign: 'center', marginTop: 40, fontSize: 15 },
});
