export interface PhoneEntry {
  id: string;
  name: string;
  number: string;
  category: string;
  notes?: string;
}

export const CATEGORIES = [
  'All',
  'Hospital',
  'Out of Hours',
  'Community',
  'Pharmacy',
  'Mental Health',
  'Social Services',
  'Practice',
];

export const phoneNumbers: PhoneEntry[] = [
  // Practice
  { id: 'p1', name: 'Practice Reception', number: '01481 000000', category: 'Practice', notes: 'Main line' },
  { id: 'p2', name: 'Practice Manager', number: '01481 000001', category: 'Practice' },
  { id: 'p3', name: 'Dispensary', number: '01481 000002', category: 'Practice' },

  // Hospital – Princess Elizabeth Hospital
  { id: 'h1', name: 'PEH Switchboard', number: '01481 725241', category: 'Hospital' },
  { id: 'h2', name: 'PEH A&E', number: '01481 725241', category: 'Hospital', notes: 'Via switchboard' },
  { id: 'h3', name: 'PEH Medical Admissions', number: '01481 725241', category: 'Hospital', notes: 'Via switchboard' },
  { id: 'h4', name: 'PEH Surgical Ward', number: '01481 725241', category: 'Hospital', notes: 'Via switchboard' },
  { id: 'h5', name: 'PEH ITU', number: '01481 725241', category: 'Hospital', notes: 'Via switchboard' },
  { id: 'h6', name: 'PEH Radiology', number: '01481 725241', category: 'Hospital', notes: 'Via switchboard' },
  { id: 'h7', name: 'PEH Pathology / Lab', number: '01481 725241', category: 'Hospital', notes: 'Via switchboard' },
  { id: 'h8', name: 'PEH Pharmacy', number: '01481 725241', category: 'Hospital', notes: 'Via switchboard' },
  { id: 'h9', name: 'PEH Obstetrics', number: '01481 725241', category: 'Hospital', notes: 'Via switchboard' },
  { id: 'h10', name: 'PEH Paediatrics', number: '01481 725241', category: 'Hospital', notes: 'Via switchboard' },

  // Out of Hours
  { id: 'o1', name: 'OOH GP Service', number: '01481 725241', category: 'Out of Hours' },
  { id: 'o2', name: 'NHS 111 (Guernsey)', number: '111', category: 'Out of Hours' },
  { id: 'o3', name: 'Emergency Services', number: '999', category: 'Out of Hours' },

  // Community
  { id: 'c1', name: 'District Nursing', number: '01481 000010', category: 'Community' },
  { id: 'c2', name: 'Community Physio', number: '01481 000011', category: 'Community' },
  { id: 'c3', name: 'Occupational Therapy', number: '01481 000012', category: 'Community' },
  { id: 'c4', name: 'Palliative Care Team', number: '01481 000013', category: 'Community' },
  { id: 'c5', name: 'Health Visitor', number: '01481 000014', category: 'Community' },

  // Pharmacy
  { id: 'ph1', name: 'Lloyds Pharmacy (Town)', number: '01481 720432', category: 'Pharmacy' },
  { id: 'ph2', name: 'Boots (High Street)', number: '01481 724865', category: 'Pharmacy' },
  { id: 'ph3', name: 'Roberts Pharmacy', number: '01481 000020', category: 'Pharmacy' },

  // Mental Health
  { id: 'm1', name: 'Guernsey Liaison Psychiatry', number: '01481 725241', category: 'Mental Health', notes: 'Via PEH switchboard' },
  { id: 'm2', name: 'Community Mental Health Team', number: '01481 000030', category: 'Mental Health' },
  { id: 'm3', name: 'CAMHS', number: '01481 000031', category: 'Mental Health' },
  { id: 'm4', name: 'Samaritans', number: '116 123', category: 'Mental Health', notes: '24/7 free' },

  // Social Services
  { id: 's1', name: 'Adult Social Care', number: '01481 000040', category: 'Social Services' },
  { id: 's2', name: 'Children\'s Services', number: '01481 000041', category: 'Social Services' },
  { id: 's3', name: 'Safeguarding Lead', number: '01481 000042', category: 'Social Services' },
];
