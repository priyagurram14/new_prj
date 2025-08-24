import type { Patient, Doctor, Caregiver, Admin, Prescription, AnyUser } from './types';
import { Pill, Syringe, SprayCan, FilePlus } from 'lucide-react';
import { subHours, addHours, startOfHour } from 'date-fns';

const now = new Date();

const prescriptions: Prescription[] = [
  { id: 'pres1', patientId: 'patient1', medication: 'Metformin', dosage: '500mg', frequencyHours: 12, nextDueTime: startOfHour(addHours(now, 1)), icon: Pill },
  { id: 'pres2', patientId: 'patient1', medication: 'Lisinopril', dosage: '10mg', frequencyHours: 24, nextDueTime: startOfHour(addHours(now, 4)), icon: Pill },
  { id: 'pres3', patientId: 'patient2', medication: 'Insulin Glargine', dosage: '20 units', frequencyHours: 24, nextDueTime: startOfHour(addHours(now, 2)), icon: Syringe },
  { id: 'pres4', patientId: 'patient2', medication: 'Atorvastatin', dosage: '40mg', frequencyHours: 24, nextDueTime: startOfHour(addHours(now, 8)), icon: Pill },
  { id: 'pres5', patientId: 'patient3', medication: 'Albuterol', dosage: '2 puffs', frequencyHours: 4, nextDueTime: startOfHour(addHours(now, 0)), icon: SprayCan },
  { id: 'pres6', patientId: 'patient3', medication: 'Montelukast', dosage: '10mg', frequencyHours: 24, nextDueTime: startOfHour(addHours(now, 6)), icon: FilePlus },
];

const generateAdherence = () => {
  const adherence: Patient['adherence'] = {};
  for (let i = 6; i >= 0; i--) {
    const date = subHours(now, i * 24).toISOString().split('T')[0];
    adherence[date] = {
      taken: Math.floor(Math.random() * 5) + 1,
      missed: Math.floor(Math.random() * 2),
    };
  }
  return adherence;
};

const patients: Patient[] = [
  {
    id: 'patient1', name: 'Alice Johnson', email: 'alice@example.com', role: 'patient', avatarUrl: 'https://placehold.co/100x100.png',
    doctorId: 'doctor1', caregiverIds: ['caregiver1'],
    prescriptions: prescriptions.filter(p => p.patientId === 'patient1'),
    adherence: generateAdherence(),
  },
  {
    id: 'patient2', name: 'Bob Williams', email: 'bob@example.com', role: 'patient', avatarUrl: 'https://placehold.co/100x100.png',
    doctorId: 'doctor1', caregiverIds: [],
    prescriptions: prescriptions.filter(p => p.patientId === 'patient2'),
    adherence: generateAdherence(),
  },
  {
    id: 'patient3', name: 'Charlie Brown', email: 'charlie@example.com', role: 'patient', avatarUrl: 'https://placehold.co/100x100.png',
    doctorId: 'doctor2', caregiverIds: ['caregiver2'],
    prescriptions: prescriptions.filter(p => p.patientId === 'patient3'),
    adherence: generateAdherence(),
  }
];

const doctors: Doctor[] = [
  { id: 'doctor1', name: 'Dr. Evelyn Reed', email: 'davis@example.com', role: 'doctor', avatarUrl: 'https://placehold.co/100x100.png', patientIds: ['patient1', 'patient2'] },
  { id: 'doctor2', name: 'Dr. Samuel Chen', email: 'chen@example.com', role: 'doctor', avatarUrl: 'https://placehold.co/100x100.png', patientIds: ['patient3'] },
];

const caregivers: Caregiver[] = [
  { id: 'caregiver1', name: 'David Johnson', email: 'david.j@example.com', role: 'caregiver', avatarUrl: 'https://placehold.co/100x100.png', patientId: 'patient1' },
  { id: 'caregiver2', name: 'Laura Brown', email: 'laura.b@example.com', role: 'caregiver', avatarUrl: 'https://placehold.co/100x100.png', patientId: 'patient3' },
];

const admins: Admin[] = [
  { id: 'admin1', name: 'Maria Garcia', email: 'maria.g@clinic.com', role: 'admin', avatarUrl: 'https://placehold.co/100x100.png' },
];

export const mockUsers: Record<string, AnyUser> = {
  ...patients.reduce((acc, user) => ({ ...acc, [user.id]: user }), {}),
  ...doctors.reduce((acc, user) => ({ ...acc, [user.id]: user }), {}),
  ...caregivers.reduce((acc, user) => ({ ...acc, [user.id]: user }), {}),
  ...admins.reduce((acc, user) => ({ ...acc, [user.id]: user }), {}),
};

export const getMockData = () => ({
  patients,
  doctors,
  caregivers,
  admins,
  prescriptions,
});

export const getPatientById = (id: string): Patient | undefined => {
  return patients.find(p => p.id === id);
}

export const getCaregiverPatient = (caregiverId: string): Patient | undefined => {
  const caregiver = caregivers.find(c => c.id === caregiverId);
  return caregiver ? getPatientById(caregiver.patientId) : undefined;
}
