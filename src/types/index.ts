export interface Patient {
  id: string
  name: string
  dateOfBirth: string
  age: number
  bloodType: string
  email: string
  phone: string
  emergencyContact: {
    name: string
    relationship: string
    phone: string
  }
  avatar: string
}

export interface Allergy {
  id: string
  name: string
  reaction: string
  severity: 'mild' | 'moderate' | 'severe'
  diagnosedDate: string
}

export interface Medication {
  id: string
  name: string
  dosage: string
  frequency: string
  prescribedBy: string
  startDate: string
  endDate?: string
  status: 'active' | 'completed' | 'past'
  instructions?: string
}

export interface LabResult {
  test: string
  result: string
  referenceRange: string
  status: 'normal' | 'abnormal' | 'borderline'
}

export interface LabReport {
  id: string
  name: string
  date: string
  provider: string
  status: 'completed' | 'pending' | 'reviewed'
  results: LabResult[]
}

export interface Prescription {
  id: string
  date: string
  provider: string
  clinic: string
  medications: {
    name: string
    dosage: string
    frequency: string
    duration: string
  }[]
}

export interface Document {
  id: string
  name: string
  type: 'lab' | 'prescription' | 'imaging' | 'vaccination' | 'discharge' | 'other'
  date: string
  provider: string
  size: string
}

export interface MedicalCondition {
  id: string
  name: string
  diagnosedDate: string
  status: 'active' | 'resolved' | 'managed'
  provider: string
}

export interface Vaccination {
  id: string
  name: string
  date: string
  provider: string
  nextDue?: string
}

export interface Procedure {
  id: string
  name: string
  date: string
  provider: string
  notes?: string
}

export interface TimelineEvent {
  id: string
  date: string
  title: string
  description: string
  provider: string
  type: 'visit' | 'lab' | 'prescription' | 'medication' | 'document' | 'vaccination'
  recordId?: string
}

export interface Activity {
  id: string
  title: string
  description: string
  date: string
  type: 'upload' | 'share' | 'view' | 'add' | 'revoke'
  status: 'completed' | 'pending' | 'active'
}

export interface Provider {
  id: string
  name: string
  type: 'doctor' | 'clinic' | 'hospital' | 'lab'
  specialty?: string
  location?: string
}

export interface ShareCategory {
  id: string
  label: string
  description: string
}

export interface AccessGrant {
  id: string
  recipientId: string
  recipientName: string
  recipientType: string
  categories: string[]
  grantedAt: string
  expiresAt: string
  status: 'active' | 'expired' | 'revoked'
  accessCode?: string
}

export interface AccessHistoryEntry {
  id: string
  actor: string
  action: string
  date: string
  type: 'view' | 'access' | 'revoke' | 'share'
}

export type ShareDuration = '1h' | '24h' | '7d' | '30d' | 'custom'
