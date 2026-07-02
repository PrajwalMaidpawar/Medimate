export interface FamilyMember {
  id: string;
  name: string;
  relationship: string; // 'Self', 'Spouse', 'Child', 'Parent', etc.
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  bloodGroup: string;
  allergies: string[];
  chronicConditions: string[];
  height: number; // in cm
  weight: number; // in kg
  avatar: string; // color tag or initials
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
  };
}

export interface ReportFinding {
  parameter: string;
  value: string;
  unit: string;
  status: 'Normal' | 'High' | 'Low' | 'Critical';
  referenceRange: string;
}

export interface MedicalReport {
  id: string;
  memberId: string;
  title: string;
  date: string;
  category: 'Blood Work' | 'Imaging' | 'Prescription' | 'Cardiology' | 'Other';
  status: 'Normal' | 'Abnormal' | 'Critical';
  summary: string;
  findings: ReportFinding[];
  questionsForDoctor: string[];
  fileSize?: string;
}

export interface MedicationLog {
  date: string; // YYYY-MM-DD
  timeOfDay: 'morning' | 'afternoon' | 'night';
  taken: boolean;
}

export interface Medication {
  id: string;
  memberId: string;
  name: string;
  dosage: string; // e.g. "1 tablet", "2 puffs"
  timing: {
    morning: boolean;
    afternoon: boolean;
    night: boolean;
  };
  foodRelation: 'before' | 'after' | 'with' | 'any';
  duration: string; // e.g. "14 days", "Ongoing"
  startDate: string;
  reminderStatus: boolean; // on/off
  active: boolean;
  refillReminder: boolean;
  pillsRemaining: number;
  totalPills: number;
  logs: MedicationLog[];
}

export interface Appointment {
  id: string;
  memberId: string;
  doctorName: string;
  specialty: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM AM/PM
  type: 'Online Video' | 'In-Person Visit';
  status: 'Upcoming' | 'Completed' | 'Cancelled';
  location: string;
  fee: string;
  rating: number;
  notes?: string;
}

export interface VitalLog {
  id: string;
  memberId: string;
  date: string; // YYYY-MM-DD
  bpSystolic: number; // e.g. 120
  bpDiastolic: number; // e.g. 80
  sugar: number; // blood glucose, e.g. 95 (mg/dL)
  weight: number; // kg
  hydration: number; // ml, e.g. 1500
  heartRate: number; // bpm, e.g. 72
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  type?: 'general' | 'symptom' | 'report' | 'medication';
  attachedReportId?: string;
}

export interface Hospital {
  id: string;
  name: string;
  type: 'Hospital' | 'Clinic' | 'Pharmacy' | 'Diagnostic Lab';
  distance: string;
  rating: number;
  address: string;
  phone: string;
  openStatus: string;
  emergencyCare: boolean;
  services: string[];
}
