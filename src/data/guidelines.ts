export interface Guideline {
  id: string;
  title: string;
  category: string;
  source: string;
  url: string;
  notes?: string;
}

export const GUIDELINE_CATEGORIES = [
  'All',
  'Guernsey',
  'Practice',
  'Cardiovascular',
  'Respiratory',
  'Diabetes',
  'Mental Health',
  'Safeguarding',
  'Prescribing',
  'National (NICE)',
];

export const guidelines: Guideline[] = [
  // Guernsey-specific
  {
    id: 'g1',
    title: 'Guernsey Medicines Formulary',
    category: 'Guernsey',
    source: 'HSC Guernsey',
    url: 'https://www.gov.gg/formulary',
    notes: 'Local formulary — preferred prescribing choices',
  },
  {
    id: 'g2',
    title: 'Guernsey Referral Guidelines',
    category: 'Guernsey',
    source: 'HSC Guernsey',
    url: 'https://www.gov.gg/referral-guidelines',
    notes: 'Local referral pathways to PEH specialties',
  },
  {
    id: 'g3',
    title: 'Guernsey Safeguarding Adults Policy',
    category: 'Safeguarding',
    source: 'HSC Guernsey',
    url: 'https://www.gov.gg/safeguarding-adults',
  },
  {
    id: 'g4',
    title: 'Guernsey Child Protection Procedures',
    category: 'Safeguarding',
    source: 'HSC Guernsey',
    url: 'https://www.gov.gg/child-protection',
  },
  {
    id: 'g5',
    title: 'Guernsey Antibiotic Guidelines',
    category: 'Prescribing',
    source: 'HSC Guernsey',
    url: 'https://www.gov.gg/antibiotic-guidelines',
    notes: 'Local empirical antibiotic guidance',
  },
  {
    id: 'g6',
    title: 'Guernsey Palliative Care Guidelines',
    category: 'Guernsey',
    source: 'HSC Guernsey',
    url: 'https://www.gov.gg/palliative-care',
  },

  // Practice-specific (placeholder — to be updated by practice)
  {
    id: 'pr1',
    title: 'Practice Prescribing Policy',
    category: 'Practice',
    source: 'Practice',
    url: 'https://example.com/prescribing-policy',
    notes: 'Internal prescribing policy — update URL',
  },
  {
    id: 'pr2',
    title: 'Practice Safeguarding Lead Contact',
    category: 'Practice',
    source: 'Practice',
    url: 'https://example.com/safeguarding',
    notes: 'Internal safeguarding SOP — update URL',
  },
  {
    id: 'pr3',
    title: 'Practice Clinical Protocols',
    category: 'Practice',
    source: 'Practice',
    url: 'https://example.com/protocols',
    notes: 'Internal protocols — update URL',
  },

  // NICE Guidelines
  {
    id: 'n1',
    title: 'Hypertension in Adults (NG136)',
    category: 'Cardiovascular',
    source: 'NICE',
    url: 'https://www.nice.org.uk/guidance/ng136',
  },
  {
    id: 'n2',
    title: 'Atrial Fibrillation (NG196)',
    category: 'Cardiovascular',
    source: 'NICE',
    url: 'https://www.nice.org.uk/guidance/ng196',
  },
  {
    id: 'n3',
    title: 'Chronic Heart Failure (NG106)',
    category: 'Cardiovascular',
    source: 'NICE',
    url: 'https://www.nice.org.uk/guidance/ng106',
  },
  {
    id: 'n4',
    title: 'Asthma: Diagnosis & Monitoring (NG80)',
    category: 'Respiratory',
    source: 'NICE',
    url: 'https://www.nice.org.uk/guidance/ng80',
  },
  {
    id: 'n5',
    title: 'COPD in Over 16s (NG115)',
    category: 'Respiratory',
    source: 'NICE',
    url: 'https://www.nice.org.uk/guidance/ng115',
  },
  {
    id: 'n6',
    title: 'Type 2 Diabetes in Adults (NG28)',
    category: 'Diabetes',
    source: 'NICE',
    url: 'https://www.nice.org.uk/guidance/ng28',
  },
  {
    id: 'n7',
    title: 'Type 1 Diabetes in Adults (NG17)',
    category: 'Diabetes',
    source: 'NICE',
    url: 'https://www.nice.org.uk/guidance/ng17',
  },
  {
    id: 'n8',
    title: 'Depression in Adults (NG222)',
    category: 'Mental Health',
    source: 'NICE',
    url: 'https://www.nice.org.uk/guidance/ng222',
  },
  {
    id: 'n9',
    title: 'Generalised Anxiety Disorder (CG113)',
    category: 'Mental Health',
    source: 'NICE',
    url: 'https://www.nice.org.uk/guidance/cg113',
  },
  {
    id: 'n10',
    title: 'Antimicrobial Prescribing (ESPAUR)',
    category: 'Prescribing',
    source: 'NICE',
    url: 'https://www.nice.org.uk/about/what-we-do/our-programmes/antimicrobial-prescribing',
    notes: 'Summary of NICE antimicrobial guidelines',
  },
];
