import type {
  Patient,
  Allergy,
  Medication,
  LabReport,
  Prescription,
  Document,
  MedicalCondition,
  Vaccination,
  Procedure,
  TimelineEvent,
  Activity,
  Provider,
  ShareCategory,
  AccessGrant,
  AccessHistoryEntry,
} from '@/types'

export const DEMO_LABEL = 'Demo Patient'

export const patient: Patient = {
  id: 'patient-001',
  name: 'Maya Sharma',
  dateOfBirth: '2004-01-12',
  age: 22,
  bloodType: 'O+',
  email: 'maya.sharma@email.demo',
  phone: '+1 (555) 012-3456',
  emergencyContact: {
    name: 'Alex Sharma',
    relationship: 'Sibling',
    phone: '+1 (555) 012-7890',
  },
  avatar: 'MS',
}

export const allergies: Allergy[] = [
  {
    id: 'allergy-001',
    name: 'Penicillin',
    reaction: 'Rash',
    severity: 'moderate',
    diagnosedDate: '2018-03-15',
  },
  {
    id: 'allergy-002',
    name: 'Peanuts',
    reaction: 'Swelling',
    severity: 'severe',
    diagnosedDate: '2010-06-20',
  },
]

export const medications: Medication[] = [
  {
    id: 'med-001',
    name: 'Vitamin D3',
    dosage: '1000 IU',
    frequency: 'Once daily',
    prescribedBy: 'Dr. Anil Sharma',
    startDate: '2026-05-01',
    status: 'active',
    instructions: 'Take with breakfast',
  },
  {
    id: 'med-002',
    name: 'Loratadine',
    dosage: '10 mg',
    frequency: 'Once daily as needed',
    prescribedBy: 'Dr. Priya Thapa',
    startDate: '2026-06-15',
    status: 'active',
    instructions: 'For seasonal allergies',
  },
  {
    id: 'med-003',
    name: 'Iron Supplement',
    dosage: '65 mg',
    frequency: 'Once daily',
    prescribedBy: 'Dr. Anil Sharma',
    startDate: '2026-07-01',
    status: 'active',
    instructions: 'Take on empty stomach',
  },
  {
    id: 'med-004',
    name: 'Amoxicillin',
    dosage: '500 mg',
    frequency: 'Twice daily',
    prescribedBy: 'Dr. Anil Sharma',
    startDate: '2026-07-12',
    endDate: '2026-07-19',
    status: 'completed',
    instructions: 'Complete full course',
  },
  {
    id: 'med-005',
    name: 'Ibuprofen',
    dosage: '400 mg',
    frequency: 'As needed',
    prescribedBy: 'Dr. Priya Thapa',
    startDate: '2025-12-10',
    endDate: '2026-01-05',
    status: 'past',
  },
]

export const medicalConditions: MedicalCondition[] = [
  {
    id: 'cond-001',
    name: 'Mild Iron Deficiency',
    diagnosedDate: '2026-06-28',
    status: 'managed',
    provider: 'CityCare Clinic',
  },
  {
    id: 'cond-002',
    name: 'Seasonal Allergic Rhinitis',
    diagnosedDate: '2024-04-10',
    status: 'active',
    provider: 'Metro Hospital',
  },
]

export const vaccinations: Vaccination[] = [
  {
    id: 'vax-001',
    name: 'Influenza (Flu)',
    date: '2025-10-15',
    provider: 'CityCare Clinic',
    nextDue: '2026-10-15',
  },
  {
    id: 'vax-002',
    name: 'COVID-19 Booster',
    date: '2025-08-20',
    provider: 'Metro Hospital',
  },
  {
    id: 'vax-003',
    name: 'Tdap',
    date: '2024-03-10',
    provider: 'CityCare Clinic',
    nextDue: '2034-03-10',
  },
]

export const procedures: Procedure[] = [
  {
    id: 'proc-001',
    name: 'Annual Physical Examination',
    date: '2026-06-28',
    provider: 'Dr. Anil Sharma, CityCare Clinic',
    notes: 'Routine checkup, all vitals normal',
  },
  {
    id: 'proc-002',
    name: 'Dental Cleaning',
    date: '2026-03-15',
    provider: 'SmileCare Dental',
  },
]

export const labReports: LabReport[] = [
  {
    id: 'lab-001',
    name: 'Complete Blood Count',
    date: '2026-07-18',
    provider: 'CityCare Diagnostics',
    status: 'reviewed',
    results: [
      { test: 'Hemoglobin', result: '13.8 g/dL', referenceRange: '12–16 g/dL', status: 'normal' },
      { test: 'White Blood Cells', result: '7.2 K/uL', referenceRange: '4.5–11 K/uL', status: 'normal' },
      { test: 'Platelets', result: '245 K/uL', referenceRange: '150–400 K/uL', status: 'normal' },
      { test: 'Red Blood Cells', result: '4.5 M/uL', referenceRange: '4.2–5.4 M/uL', status: 'normal' },
      { test: 'Hematocrit', result: '41%', referenceRange: '37–47%', status: 'normal' },
    ],
  },
  {
    id: 'lab-002',
    name: 'Lipid Profile',
    date: '2026-06-21',
    provider: 'HealthLab Diagnostics',
    status: 'reviewed',
    results: [
      { test: 'Total Cholesterol', result: '185 mg/dL', referenceRange: '<200 mg/dL', status: 'normal' },
      { test: 'HDL Cholesterol', result: '58 mg/dL', referenceRange: '>40 mg/dL', status: 'normal' },
      { test: 'LDL Cholesterol', result: '105 mg/dL', referenceRange: '<130 mg/dL', status: 'normal' },
      { test: 'Triglycerides', result: '110 mg/dL', referenceRange: '<150 mg/dL', status: 'normal' },
    ],
  },
  {
    id: 'lab-003',
    name: 'Iron Studies',
    date: '2026-06-28',
    provider: 'CityCare Diagnostics',
    status: 'reviewed',
    results: [
      { test: 'Serum Iron', result: '55 mcg/dL', referenceRange: '60–170 mcg/dL', status: 'borderline' },
      { test: 'Ferritin', result: '18 ng/mL', referenceRange: '20–200 ng/mL', status: 'borderline' },
      { test: 'TIBC', result: '380 mcg/dL', referenceRange: '250–450 mcg/dL', status: 'normal' },
    ],
  },
  {
    id: 'lab-004',
    name: 'Thyroid Panel',
    date: '2026-05-10',
    provider: 'HealthLab Diagnostics',
    status: 'reviewed',
    results: [
      { test: 'TSH', result: '2.1 mIU/L', referenceRange: '0.4–4.0 mIU/L', status: 'normal' },
      { test: 'Free T4', result: '1.2 ng/dL', referenceRange: '0.8–1.8 ng/dL', status: 'normal' },
    ],
  },
]

export const prescriptions: Prescription[] = [
  {
    id: 'rx-001',
    date: '2026-07-12',
    provider: 'Dr. Anil Sharma',
    clinic: 'CityCare Clinic',
    medications: [
      { name: 'Amoxicillin', dosage: '500 mg', frequency: 'Twice daily', duration: '7 days' },
    ],
  },
  {
    id: 'rx-002',
    date: '2026-06-28',
    provider: 'Dr. Anil Sharma',
    clinic: 'CityCare Clinic',
    medications: [
      { name: 'Iron Supplement', dosage: '65 mg', frequency: 'Once daily', duration: '90 days' },
      { name: 'Vitamin D3', dosage: '1000 IU', frequency: 'Once daily', duration: '90 days' },
    ],
  },
  {
    id: 'rx-003',
    date: '2026-06-15',
    provider: 'Dr. Priya Thapa',
    clinic: 'Metro Hospital',
    medications: [
      { name: 'Loratadine', dosage: '10 mg', frequency: 'Once daily as needed', duration: '30 days' },
    ],
  },
]

export const documents: Document[] = [
  {
    id: 'doc-001',
    name: 'Blood_Test_July_2026.pdf',
    type: 'lab',
    date: '2026-07-18',
    provider: 'CityCare Diagnostics',
    size: '245 KB',
  },
  {
    id: 'doc-002',
    name: 'Prescription_July_2026.pdf',
    type: 'prescription',
    date: '2026-07-12',
    provider: 'CityCare Clinic',
    size: '128 KB',
  },
  {
    id: 'doc-003',
    name: 'Lipid_Profile_June_2026.pdf',
    type: 'lab',
    date: '2026-06-21',
    provider: 'HealthLab Diagnostics',
    size: '198 KB',
  },
  {
    id: 'doc-004',
    name: 'Checkup_Summary_June_2026.pdf',
    type: 'discharge',
    date: '2026-06-28',
    provider: 'CityCare Clinic',
    size: '312 KB',
  },
  {
    id: 'doc-005',
    name: 'Vaccination_Record_2025.pdf',
    type: 'vaccination',
    date: '2025-10-15',
    provider: 'CityCare Clinic',
    size: '156 KB',
  },
  {
    id: 'doc-006',
    name: 'Chest_XRay_2024.pdf',
    type: 'imaging',
    date: '2024-11-20',
    provider: 'Metro Hospital',
    size: '1.2 MB',
  },
]

export const timelineEvents: TimelineEvent[] = [
  {
    id: 'tl-001',
    date: '2026-08-01',
    title: 'Medication updated',
    description: 'Iron supplement dosage adjusted by Dr. Anil Sharma',
    provider: 'CityCare Clinic',
    type: 'medication',
  },
  {
    id: 'tl-002',
    date: '2026-07-18',
    title: 'Blood test completed',
    description: 'Complete Blood Count results available',
    provider: 'CityCare Diagnostics',
    type: 'lab',
    recordId: 'lab-001',
  },
  {
    id: 'tl-003',
    date: '2026-07-12',
    title: 'Prescription added',
    description: 'Amoxicillin prescribed for minor infection',
    provider: 'Dr. Anil Sharma',
    type: 'prescription',
    recordId: 'rx-001',
  },
  {
    id: 'tl-004',
    date: '2026-06-28',
    title: 'General checkup',
    description: 'Annual physical examination completed',
    provider: 'CityCare Clinic',
    type: 'visit',
  },
  {
    id: 'tl-005',
    date: '2026-06-21',
    title: 'Lipid profile completed',
    description: 'Cholesterol levels within normal range',
    provider: 'HealthLab Diagnostics',
    type: 'lab',
    recordId: 'lab-002',
  },
  {
    id: 'tl-006',
    date: '2026-05-10',
    title: 'Thyroid panel completed',
    description: 'Thyroid function tests normal',
    provider: 'HealthLab Diagnostics',
    type: 'lab',
    recordId: 'lab-004',
  },
  {
    id: 'tl-007',
    date: '2026-03-15',
    title: 'Vaccination record added',
    description: 'Tdap vaccination on file',
    provider: 'CityCare Clinic',
    type: 'vaccination',
  },
]

export const recentActivities: Activity[] = [
  {
    id: 'act-001',
    title: 'Blood Test uploaded',
    description: 'Complete Blood Count from CityCare Diagnostics',
    date: '2026-07-18T14:30:00',
    type: 'upload',
    status: 'completed',
  },
  {
    id: 'act-002',
    title: 'Prescription added',
    description: 'Amoxicillin prescription from Dr. Anil Sharma',
    date: '2026-07-12T10:15:00',
    type: 'add',
    status: 'completed',
  },
  {
    id: 'act-003',
    title: 'Health record shared with CityCare Clinic',
    description: 'Medical history, allergies, and medications shared',
    date: '2026-07-10T09:00:00',
    type: 'share',
    status: 'completed',
  },
  {
    id: 'act-004',
    title: 'Dr. Sharma viewed your record',
    description: 'Accessed medications and lab reports',
    date: '2026-07-10T11:45:00',
    type: 'view',
    status: 'completed',
  },
]

export const providers: Provider[] = [
  {
    id: 'prov-001',
    name: 'Dr. Anil Sharma',
    type: 'doctor',
    specialty: 'General Medicine',
    location: 'CityCare Clinic',
  },
  {
    id: 'prov-002',
    name: 'Dr. Priya Thapa',
    type: 'doctor',
    specialty: 'Internal Medicine',
    location: 'Metro Hospital',
  },
  {
    id: 'prov-003',
    name: 'CityCare Clinic',
    type: 'clinic',
    location: 'Downtown Medical District',
  },
  {
    id: 'prov-004',
    name: 'Metro Hospital',
    type: 'hospital',
    location: 'Central Healthcare Campus',
  },
  {
    id: 'prov-005',
    name: 'CityCare Diagnostics',
    type: 'lab',
    location: 'CityCare Medical Center',
  },
  {
    id: 'prov-006',
    name: 'HealthLab Diagnostics',
    type: 'lab',
    location: 'HealthLab Building',
  },
]

export const shareCategories: ShareCategory[] = [
  { id: 'medical-history', label: 'Medical History', description: 'Conditions, diagnoses, and treatment history' },
  { id: 'allergies', label: 'Allergies', description: 'Known allergies and reactions' },
  { id: 'medications', label: 'Medications', description: 'Current and past medications' },
  { id: 'lab-reports', label: 'Lab Reports', description: 'Blood tests and lab results' },
  { id: 'prescriptions', label: 'Prescriptions', description: 'Prescription records' },
  { id: 'vaccinations', label: 'Vaccinations', description: 'Immunization records' },
  { id: 'full-record', label: 'Full Health Record', description: 'Complete health profile' },
]

export const initialAccessGrants: AccessGrant[] = [
  {
    id: 'access-001',
    recipientId: 'prov-001',
    recipientName: 'Dr. Anil Sharma',
    recipientType: 'CityCare Clinic',
    categories: ['medical-history', 'allergies', 'medications'],
    grantedAt: '2026-08-13T08:00:00',
    expiresAt: '2026-08-15T08:00:00',
    status: 'active',
    accessCode: 'HP-2847',
  },
  {
    id: 'access-002',
    recipientId: 'prov-004',
    recipientName: 'Metro Hospital',
    recipientType: 'Hospital',
    categories: ['lab-reports'],
    grantedAt: '2026-08-05T10:00:00',
    expiresAt: '2026-08-20T10:00:00',
    status: 'active',
    accessCode: 'HP-3912',
  },
]

export const accessHistory: AccessHistoryEntry[] = [
  {
    id: 'hist-001',
    actor: 'Dr. Anil Sharma',
    action: 'viewed your record',
    date: '2026-08-14T11:30:00',
    type: 'view',
  },
  {
    id: 'hist-002',
    actor: 'CityCare Clinic',
    action: 'accessed lab reports',
    date: '2026-08-13T15:00:00',
    type: 'access',
  },
  {
    id: 'hist-003',
    actor: 'Metro Hospital',
    action: 'access revoked',
    date: '2026-08-10T09:00:00',
    type: 'revoke',
  },
  {
    id: 'hist-004',
    actor: 'Dr. Priya Thapa',
    action: 'viewed your medications',
    date: '2026-08-08T14:20:00',
    type: 'view',
  },
]

export const dashboardStats = {
  healthRecords: 24,
  activeMedications: 3,
  knownAllergies: 2,
  recentReports: 4,
}

export const healthSummary = {
  bloodType: 'O+',
  allergies: ['Penicillin', 'Peanuts'],
  activeMedications: 3,
  chronicConditions: 2,
  lastCheckup: '2026-07-18',
}

export const recentRecords = [
  {
    id: 'rec-001',
    title: 'Complete Blood Count',
    type: 'Lab Report',
    date: '2026-07-18',
  },
  {
    id: 'rec-002',
    title: 'Prescription',
    type: 'Medication',
    date: '2026-07-12',
  },
  {
    id: 'rec-003',
    title: 'General Checkup',
    type: 'Visit',
    date: '2026-06-28',
  },
]

export const privacyFeatures = [
  {
    title: 'Granular Sharing',
    description: 'Share only what is necessary.',
    icon: 'share' as const,
  },
  {
    title: 'Temporary Access',
    description: 'Access expires automatically.',
    icon: 'clock' as const,
  },
  {
    title: 'Access History',
    description: 'See who accessed your records.',
    icon: 'history' as const,
  },
  {
    title: 'Revocable Access',
    description: 'Remove access whenever you choose.',
    icon: 'shield' as const,
  },
]

export const documentCategories = [
  { id: 'lab', label: 'Lab Reports' },
  { id: 'prescription', label: 'Prescriptions' },
  { id: 'imaging', label: 'Imaging' },
  { id: 'vaccination', label: 'Vaccination Records' },
  { id: 'discharge', label: 'Discharge Summaries' },
  { id: 'other', label: 'Other' },
]

export const MOCK_ACCESS_CODE = 'HP-4829'
