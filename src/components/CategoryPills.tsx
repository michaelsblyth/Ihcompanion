import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';

interface Props {
  categories: string[];
  selected: string;
  onSelect: (cat: string) => void;
}

export default function CategoryPills({ categories, selected, onSelect }: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {categories.map((cat) => (
        <TouchableOpacity
          key={cat}
          style={[styles.pill, selected === cat && styles.pillActive]}
          onPress={() => onSelect(cat)}
        >
          <Text style={[styles.label, selected === cat && styles.labelActive]}>{cat}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    gap: 8,
  },
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#f0f4f8',
    borderWidth: 1,
    borderColor: '#dde3ea',
  },
  pillActive: {
    backgroundColor: '#1a5276',
    borderColor: '#1a5276',
  },
  label: {
    fontSize: 13,
    color: '#444',
    fontWeight: '500',
  },
  labelActive: {
    color: '#fff',
  },
});
