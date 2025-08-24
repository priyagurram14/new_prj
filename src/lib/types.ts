import type { LucideIcon } from 'lucide-react';

export type Role = 'patient' | 'doctor' | 'caregiver' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  role: Role;
}

export interface Prescription {
  id: string;
  patientId: string;
  medication: string;
  dosage: string;
  frequencyHours: number; 
  nextDueTime: Date;
  icon: LucideIcon;
}

export interface Dose {
  id: string;
  prescriptionId: string;
  scheduledTime: Date;
  status: 'taken' | 'missed' | 'upcoming';
  takenAt?: Date;
}

export interface Patient extends User {
  role: 'patient';
  doctorId: string;
  caregiverIds: string[];
  prescriptions: Prescription[];
  adherence: { [date: string]: { taken: number; missed: number } };
}

export interface Doctor extends User {
  role: 'doctor';
  patientIds: string[];
}

export interface Caregiver extends User {
  role: 'caregiver';
  patientId: string;
}

export interface Admin extends User {
  role: 'admin';
}

export type AnyUser = Patient | Doctor | Caregiver | Admin;
