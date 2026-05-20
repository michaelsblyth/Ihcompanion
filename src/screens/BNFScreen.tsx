import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Linking, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

interface QuickLink {
  label: string;
  url: string;
  description: string;
  icon: string;
}

const BNF_LINKS: QuickLink[] = [
  {
    label: 'BNF Drug Search',
    url: 'https://bnf.nice.org.uk/drugs/',
    description: 'Search all BNF drug monographs',
    icon: 'search',
  },
  {
    label: 'BNF Interactions',
    url: 'https://bnf.nice.org.uk/interaction/',
    description: 'Check drug interactions',
    icon: 'git-compare-outline',
  },
  {
    label: 'BNFc (Children)',
    url: 'https://bnfc.nice.org.uk/drugs/',
    description: 'British National Formulary for Children',
    icon: 'people-outline',
  },
  {
    label: 'NICE Guidance',
    url: 'https://www.nice.org.uk/guidance',
    description: 'All NICE clinical guidelines and pathways',
    icon: 'document-text-outline',
  },
  {
    label: 'CKS (Clinical Knowledge Summaries)',
    url: 'https://cks.nice.org.uk/',
    description: 'Quick primary care clinical topics',
    icon: 'bulb-outline',
  },
  {
    label: 'Medicines Complete',
    url: 'https://about.medicinescomplete.com/',
    description: 'BNF via Medicines Complete (requires login)',
    icon: 'library-outline',
  },
  {
    label: 'Guernsey Formulary',
    url: 'https://www.gov.gg/formulary',
    description: 'Local Guernsey prescribing formulary',
    icon: 'flag-outline',
  },
  {
    label: 'Specialist Pharmacy Service',
    url: 'https://www.sps.nhs.uk/',
    description: 'Unlicensed medicines, renal, hepatic dosing',
    icon: 'flask-outline',
  },
];

async function openLink(url: string) {
  const supported = await Linking.canOpenURL(url);
  if (supported) {
    Linking.openURL(url);
  } else {
    Alert.alert('Cannot open link', url);
  }
}

export default function BNFScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>BNF & Resources</Text>
      </View>
      <View style={styles.content}>
        {BNF_LINKS.map((link) => (
          <TouchableOpacity
            key={link.url}
            style={styles.card}
            onPress={() => openLink(link.url)}
            activeOpacity={0.75}
          >
            <View style={styles.iconWrap}>
              <Ionicons name={link.icon as any} size={22} color="#1a5276" />
            </View>
            <View style={styles.cardText}>
              <Text style={styles.cardLabel}>{link.label}</Text>
              <Text style={styles.cardDesc}>{link.description}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#ccc" />
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  header: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: { fontSize: 22, fontWeight: '700', color: '#1a5276' },
  content: { padding: 16, gap: 10 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fafcff',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#e8eef5',
    gap: 12,
  },
  iconWrap: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: '#eaf2fb',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardText: { flex: 1 },
  cardLabel: { fontSize: 15, fontWeight: '600', color: '#1a1a1a' },
  cardDesc: { fontSize: 12, color: '#888', marginTop: 2 },
});
