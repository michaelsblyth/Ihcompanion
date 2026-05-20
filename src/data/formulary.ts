export type FormularyStatus = 'Preferred' | 'Restricted' | 'Specialist only' | 'Non-formulary';

export interface FormularyEntry {
  id: string;
  drug: string;
  class: string;
  status: FormularyStatus;
  notes?: string;
  bnfUrl: string;
}

export const DRUG_CLASSES = [
  'All',
  'Cardiovascular',
  'Respiratory',
  'Analgesics',
  'Antibiotics',
  'Diabetes',
  'Mental Health',
  'Gastro',
  'Endocrine',
  'Anticoagulants',
  'Neurological',
];

export const STATUS_COLOURS: Record<FormularyStatus, string> = {
  Preferred: '#2e7d32',
  Restricted: '#e65100',
  'Specialist only': '#1565c0',
  'Non-formulary': '#b71c1c',
};

export const formulary: FormularyEntry[] = [
  // Cardiovascular
  { id: 'f1', drug: 'Amlodipine', class: 'Cardiovascular', status: 'Preferred', notes: '1st line CCB', bnfUrl: 'https://bnf.nice.org.uk/drugs/amlodipine/' },
  { id: 'f2', drug: 'Ramipril', class: 'Cardiovascular', status: 'Preferred', notes: '1st line ACEi', bnfUrl: 'https://bnf.nice.org.uk/drugs/ramipril/' },
  { id: 'f3', drug: 'Lisinopril', class: 'Cardiovascular', status: 'Preferred', bnfUrl: 'https://bnf.nice.org.uk/drugs/lisinopril/' },
  { id: 'f4', drug: 'Losartan', class: 'Cardiovascular', status: 'Preferred', notes: '1st line ARB', bnfUrl: 'https://bnf.nice.org.uk/drugs/losartan/' },
  { id: 'f5', drug: 'Bisoprolol', class: 'Cardiovascular', status: 'Preferred', bnfUrl: 'https://bnf.nice.org.uk/drugs/bisoprolol/' },
  { id: 'f6', drug: 'Atenolol', class: 'Cardiovascular', status: 'Restricted', notes: 'Prefer bisoprolol', bnfUrl: 'https://bnf.nice.org.uk/drugs/atenolol/' },
  { id: 'f7', drug: 'Indapamide', class: 'Cardiovascular', status: 'Preferred', notes: '1st line thiazide-like', bnfUrl: 'https://bnf.nice.org.uk/drugs/indapamide/' },
  { id: 'f8', drug: 'Atorvastatin', class: 'Cardiovascular', status: 'Preferred', notes: '1st line statin', bnfUrl: 'https://bnf.nice.org.uk/drugs/atorvastatin/' },
  { id: 'f9', drug: 'Simvastatin', class: 'Cardiovascular', status: 'Restricted', notes: 'Only if atorvastatin not tolerated', bnfUrl: 'https://bnf.nice.org.uk/drugs/simvastatin/' },
  { id: 'f10', drug: 'Aspirin', class: 'Cardiovascular', status: 'Preferred', bnfUrl: 'https://bnf.nice.org.uk/drugs/aspirin/' },
  { id: 'f11', drug: 'Clopidogrel', class: 'Cardiovascular', status: 'Preferred', bnfUrl: 'https://bnf.nice.org.uk/drugs/clopidogrel/' },
  { id: 'f12', drug: 'Digoxin', class: 'Cardiovascular', status: 'Restricted', notes: 'Cardiologist advice', bnfUrl: 'https://bnf.nice.org.uk/drugs/digoxin/' },
  { id: 'f13', drug: 'Furosemide', class: 'Cardiovascular', status: 'Preferred', bnfUrl: 'https://bnf.nice.org.uk/drugs/furosemide/' },
  { id: 'f14', drug: 'Spironolactone', class: 'Cardiovascular', status: 'Preferred', notes: 'HF / mineralocorticoid excess', bnfUrl: 'https://bnf.nice.org.uk/drugs/spironolactone/' },
  { id: 'f15', drug: 'Ivabradine', class: 'Cardiovascular', status: 'Specialist only', bnfUrl: 'https://bnf.nice.org.uk/drugs/ivabradine/' },
  { id: 'f16', drug: 'Sacubitril/valsartan', class: 'Cardiovascular', status: 'Specialist only', notes: 'Cardiologist initiation', bnfUrl: 'https://bnf.nice.org.uk/drugs/sacubitril-with-valsartan/' },

  // Anticoagulants
  { id: 'ac1', drug: 'Apixaban', class: 'Anticoagulants', status: 'Preferred', notes: '1st line DOAC for AF', bnfUrl: 'https://bnf.nice.org.uk/drugs/apixaban/' },
  { id: 'ac2', drug: 'Rivaroxaban', class: 'Anticoagulants', status: 'Preferred', bnfUrl: 'https://bnf.nice.org.uk/drugs/rivaroxaban/' },
  { id: 'ac3', drug: 'Edoxaban', class: 'Anticoagulants', status: 'Preferred', bnfUrl: 'https://bnf.nice.org.uk/drugs/edoxaban/' },
  { id: 'ac4', drug: 'Dabigatran', class: 'Anticoagulants', status: 'Restricted', notes: 'Prefer apixaban', bnfUrl: 'https://bnf.nice.org.uk/drugs/dabigatran-etexilate/' },
  { id: 'ac5', drug: 'Warfarin', class: 'Anticoagulants', status: 'Restricted', notes: 'Mechanical valves / specific indications', bnfUrl: 'https://bnf.nice.org.uk/drugs/warfarin/' },

  // Respiratory
  { id: 'r1', drug: 'Salbutamol inhaler', class: 'Respiratory', status: 'Preferred', notes: 'SABA — reliever', bnfUrl: 'https://bnf.nice.org.uk/drugs/salbutamol/' },
  { id: 'r2', drug: 'Beclometasone inhaler', class: 'Respiratory', status: 'Preferred', notes: '1st line ICS', bnfUrl: 'https://bnf.nice.org.uk/drugs/beclometasone-dipropionate/' },
  { id: 'r3', drug: 'Fluticasone inhaler', class: 'Respiratory', status: 'Preferred', bnfUrl: 'https://bnf.nice.org.uk/drugs/fluticasone-propionate/' },
  { id: 'r4', drug: 'Salmeterol', class: 'Respiratory', status: 'Preferred', notes: 'LABA — always with ICS', bnfUrl: 'https://bnf.nice.org.uk/drugs/salmeterol/' },
  { id: 'r5', drug: 'Tiotropium', class: 'Respiratory', status: 'Preferred', notes: 'LAMA — COPD', bnfUrl: 'https://bnf.nice.org.uk/drugs/tiotropium/' },
  { id: 'r6', drug: 'Montelukast', class: 'Respiratory', status: 'Preferred', notes: 'Leukotriene antagonist', bnfUrl: 'https://bnf.nice.org.uk/drugs/montelukast/' },
  { id: 'r7', drug: 'Prednisolone', class: 'Respiratory', status: 'Preferred', notes: 'Acute exacerbations', bnfUrl: 'https://bnf.nice.org.uk/drugs/prednisolone/' },

  // Diabetes
  { id: 'd1', drug: 'Metformin', class: 'Diabetes', status: 'Preferred', notes: '1st line T2DM', bnfUrl: 'https://bnf.nice.org.uk/drugs/metformin-hydrochloride/' },
  { id: 'd2', drug: 'Empagliflozin', class: 'Diabetes', status: 'Preferred', notes: 'SGLT2i — CVD/HF benefit', bnfUrl: 'https://bnf.nice.org.uk/drugs/empagliflozin/' },
  { id: 'd3', drug: 'Dapagliflozin', class: 'Diabetes', status: 'Preferred', bnfUrl: 'https://bnf.nice.org.uk/drugs/dapagliflozin/' },
  { id: 'd4', drug: 'Semaglutide (oral)', class: 'Diabetes', status: 'Preferred', notes: 'GLP1 RA — weight benefit', bnfUrl: 'https://bnf.nice.org.uk/drugs/semaglutide/' },
  { id: 'd5', drug: 'Semaglutide (SC)', class: 'Diabetes', status: 'Restricted', notes: 'Initiate per local pathway', bnfUrl: 'https://bnf.nice.org.uk/drugs/semaglutide/' },
  { id: 'd6', drug: 'Sitagliptin', class: 'Diabetes', status: 'Preferred', notes: 'DPP4i', bnfUrl: 'https://bnf.nice.org.uk/drugs/sitagliptin/' },
  { id: 'd7', drug: 'Gliclazide', class: 'Diabetes', status: 'Preferred', notes: 'Sulfonylurea — prefer MR', bnfUrl: 'https://bnf.nice.org.uk/drugs/gliclazide/' },
  { id: 'd8', drug: 'Insulin glargine', class: 'Diabetes', status: 'Preferred', notes: 'Basal insulin', bnfUrl: 'https://bnf.nice.org.uk/drugs/insulin-glargine/' },
  { id: 'd9', drug: 'Insulin aspart', class: 'Diabetes', status: 'Preferred', notes: 'Rapid-acting insulin', bnfUrl: 'https://bnf.nice.org.uk/drugs/insulin-aspart/' },

  // Analgesics
  { id: 'a1', drug: 'Paracetamol', class: 'Analgesics', status: 'Preferred', bnfUrl: 'https://bnf.nice.org.uk/drugs/paracetamol/' },
  { id: 'a2', drug: 'Ibuprofen', class: 'Analgesics', status: 'Preferred', notes: 'Avoid in renal impairment, elderly', bnfUrl: 'https://bnf.nice.org.uk/drugs/ibuprofen/' },
  { id: 'a3', drug: 'Naproxen', class: 'Analgesics', status: 'Preferred', bnfUrl: 'https://bnf.nice.org.uk/drugs/naproxen/' },
  { id: 'a4', drug: 'Codeine', class: 'Analgesics', status: 'Restricted', notes: 'Short course only — avoid long-term', bnfUrl: 'https://bnf.nice.org.uk/drugs/codeine-phosphate/' },
  { id: 'a5', drug: 'Tramadol', class: 'Analgesics', status: 'Restricted', notes: 'Avoid if possible', bnfUrl: 'https://bnf.nice.org.uk/drugs/tramadol-hydrochloride/' },
  { id: 'a6', drug: 'Morphine (oral)', class: 'Analgesics', status: 'Preferred', notes: 'Cancer/palliative pain', bnfUrl: 'https://bnf.nice.org.uk/drugs/morphine/' },
  { id: 'a7', drug: 'Gabapentin', class: 'Analgesics', status: 'Restricted', notes: 'Neuropathic — specialist review', bnfUrl: 'https://bnf.nice.org.uk/drugs/gabapentin/' },
  { id: 'a8', drug: 'Pregabalin', class: 'Analgesics', status: 'Restricted', notes: 'Neuropathic — specialist review', bnfUrl: 'https://bnf.nice.org.uk/drugs/pregabalin/' },
  { id: 'a9', drug: 'Amitriptyline', class: 'Analgesics', status: 'Preferred', notes: 'Neuropathic pain / migraine prophylaxis', bnfUrl: 'https://bnf.nice.org.uk/drugs/amitriptyline-hydrochloride/' },

  // Antibiotics
  { id: 'ab1', drug: 'Amoxicillin', class: 'Antibiotics', status: 'Preferred', notes: 'Refer to local AB guideline', bnfUrl: 'https://bnf.nice.org.uk/drugs/amoxicillin/' },
  { id: 'ab2', drug: 'Phenoxymethylpenicillin', class: 'Antibiotics', status: 'Preferred', notes: 'Tonsillitis / strep throat', bnfUrl: 'https://bnf.nice.org.uk/drugs/phenoxymethylpenicillin/' },
  { id: 'ab3', drug: 'Co-amoxiclav', class: 'Antibiotics', status: 'Restricted', notes: 'Use narrow spectrum first', bnfUrl: 'https://bnf.nice.org.uk/drugs/co-amoxiclav/' },
  { id: 'ab4', drug: 'Doxycycline', class: 'Antibiotics', status: 'Preferred', bnfUrl: 'https://bnf.nice.org.uk/drugs/doxycycline/' },
  { id: 'ab5', drug: 'Clarithromycin', class: 'Antibiotics', status: 'Preferred', notes: 'Penicillin allergy / atypicals', bnfUrl: 'https://bnf.nice.org.uk/drugs/clarithromycin/' },
  { id: 'ab6', drug: 'Trimethoprim', class: 'Antibiotics', status: 'Preferred', notes: 'UTI — check local resistance', bnfUrl: 'https://bnf.nice.org.uk/drugs/trimethoprim/' },
  { id: 'ab7', drug: 'Nitrofurantoin', class: 'Antibiotics', status: 'Preferred', notes: 'UTI — avoid in GFR <30', bnfUrl: 'https://bnf.nice.org.uk/drugs/nitrofurantoin/' },
  { id: 'ab8', drug: 'Flucloxacillin', class: 'Antibiotics', status: 'Preferred', notes: 'Skin / soft tissue', bnfUrl: 'https://bnf.nice.org.uk/drugs/flucloxacillin/' },
  { id: 'ab9', drug: 'Metronidazole', class: 'Antibiotics', status: 'Preferred', bnfUrl: 'https://bnf.nice.org.uk/drugs/metronidazole/' },
  { id: 'ab10', drug: 'Ciprofloxacin', class: 'Antibiotics', status: 'Restricted', notes: 'Reserve — refer to guideline', bnfUrl: 'https://bnf.nice.org.uk/drugs/ciprofloxacin/' },

  // Mental Health
  { id: 'mh1', drug: 'Sertraline', class: 'Mental Health', status: 'Preferred', notes: '1st line SSRI', bnfUrl: 'https://bnf.nice.org.uk/drugs/sertraline/' },
  { id: 'mh2', drug: 'Fluoxetine', class: 'Mental Health', status: 'Preferred', notes: '1st line in young adults', bnfUrl: 'https://bnf.nice.org.uk/drugs/fluoxetine/' },
  { id: 'mh3', drug: 'Citalopram', class: 'Mental Health', status: 'Preferred', bnfUrl: 'https://bnf.nice.org.uk/drugs/citalopram/' },
  { id: 'mh4', drug: 'Escitalopram', class: 'Mental Health', status: 'Preferred', bnfUrl: 'https://bnf.nice.org.uk/drugs/escitalopram/' },
  { id: 'mh5', drug: 'Venlafaxine', class: 'Mental Health', status: 'Preferred', notes: 'SNRI — monitor BP', bnfUrl: 'https://bnf.nice.org.uk/drugs/venlafaxine/' },
  { id: 'mh6', drug: 'Mirtazapine', class: 'Mental Health', status: 'Preferred', notes: 'Useful if insomnia/low appetite', bnfUrl: 'https://bnf.nice.org.uk/drugs/mirtazapine/' },
  { id: 'mh7', drug: 'Quetiapine', class: 'Mental Health', status: 'Restricted', notes: 'Psychiatry advice recommended', bnfUrl: 'https://bnf.nice.org.uk/drugs/quetiapine/' },
  { id: 'mh8', drug: 'Lithium', class: 'Mental Health', status: 'Specialist only', notes: 'Shared care — psychiatry led', bnfUrl: 'https://bnf.nice.org.uk/drugs/lithium-carbonate/' },
  { id: 'mh9', drug: 'Diazepam', class: 'Mental Health', status: 'Restricted', notes: 'Short-term only — addiction risk', bnfUrl: 'https://bnf.nice.org.uk/drugs/diazepam/' },
  { id: 'mh10', drug: 'Zopiclone', class: 'Mental Health', status: 'Restricted', notes: 'Max 2-4 weeks', bnfUrl: 'https://bnf.nice.org.uk/drugs/zopiclone/' },

  // Gastro
  { id: 'gi1', drug: 'Omeprazole', class: 'Gastro', status: 'Preferred', notes: '1st line PPI', bnfUrl: 'https://bnf.nice.org.uk/drugs/omeprazole/' },
  { id: 'gi2', drug: 'Lansoprazole', class: 'Gastro', status: 'Preferred', bnfUrl: 'https://bnf.nice.org.uk/drugs/lansoprazole/' },
  { id: 'gi3', drug: 'Ranitidine', class: 'Gastro', status: 'Non-formulary', notes: 'Withdrawn — use PPI', bnfUrl: 'https://bnf.nice.org.uk/drugs/ranitidine/' },
  { id: 'gi4', drug: 'Loperamide', class: 'Gastro', status: 'Preferred', bnfUrl: 'https://bnf.nice.org.uk/drugs/loperamide-hydrochloride/' },
  { id: 'gi5', drug: 'Senna', class: 'Gastro', status: 'Preferred', notes: '1st line stimulant laxative', bnfUrl: 'https://bnf.nice.org.uk/drugs/senna/' },
  { id: 'gi6', drug: 'Macrogol', class: 'Gastro', status: 'Preferred', notes: 'Osmotic laxative', bnfUrl: 'https://bnf.nice.org.uk/drugs/macrogols/' },
  { id: 'gi7', drug: 'Ondansetron', class: 'Gastro', status: 'Restricted', notes: 'Nausea / oncology / post-op', bnfUrl: 'https://bnf.nice.org.uk/drugs/ondansetron/' },
  { id: 'gi8', drug: 'Metoclopramide', class: 'Gastro', status: 'Restricted', notes: 'Short-term only (<5 days)', bnfUrl: 'https://bnf.nice.org.uk/drugs/metoclopramide-hydrochloride/' },

  // Endocrine
  { id: 'e1', drug: 'Levothyroxine', class: 'Endocrine', status: 'Preferred', bnfUrl: 'https://bnf.nice.org.uk/drugs/levothyroxine-sodium/' },
  { id: 'e2', drug: 'Carbimazole', class: 'Endocrine', status: 'Restricted', notes: 'Endocrinology review', bnfUrl: 'https://bnf.nice.org.uk/drugs/carbimazole/' },
  { id: 'e3', drug: 'HRT (Estradiol patches)', class: 'Endocrine', status: 'Preferred', notes: 'Transdermal preferred', bnfUrl: 'https://bnf.nice.org.uk/drugs/estradiol/' },
  { id: 'e4', drug: 'Testosterone (male)', class: 'Endocrine', status: 'Specialist only', notes: 'Endocrinology/urology led', bnfUrl: 'https://bnf.nice.org.uk/drugs/testosterone/' },

  // Neurological
  { id: 'ne1', drug: 'Sumatriptan', class: 'Neurological', status: 'Preferred', notes: 'Migraine acute', bnfUrl: 'https://bnf.nice.org.uk/drugs/sumatriptan/' },
  { id: 'ne2', drug: 'Topiramate', class: 'Neurological', status: 'Restricted', notes: 'Migraine prophylaxis — teratogenic', bnfUrl: 'https://bnf.nice.org.uk/drugs/topiramate/' },
  { id: 'ne3', drug: 'Propranolol', class: 'Neurological', status: 'Preferred', notes: 'Migraine prophylaxis', bnfUrl: 'https://bnf.nice.org.uk/drugs/propranolol-hydrochloride/' },
  { id: 'ne4', drug: 'Levetiracetam', class: 'Neurological', status: 'Specialist only', notes: 'Neurology led', bnfUrl: 'https://bnf.nice.org.uk/drugs/levetiracetam/' },
  { id: 'ne5', drug: 'Lamotrigine', class: 'Neurological', status: 'Specialist only', notes: 'Neurology led', bnfUrl: 'https://bnf.nice.org.uk/drugs/lamotrigine/' },
  { id: 'ne6', drug: 'Donepezil', class: 'Neurological', status: 'Restricted', notes: 'Dementia — shared care', bnfUrl: 'https://bnf.nice.org.uk/drugs/donepezil-hydrochloride/' },
];
