'use client';
import { useState } from 'react';
import { getMockData, getPatientById } from '@/lib/data';
import type { Doctor, Patient } from '@/lib/types';
import { PatientDetails } from './doctor/patient-details';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { ScrollArea } from '../ui/scroll-area';

interface DoctorViewProps {
  doctor: Doctor;
}

export function DoctorView({ doctor }: DoctorViewProps) {
  const { patients } = getMockData();
  const doctorPatients = patients.filter(p => doctor.patientIds.includes(p.id));

  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(doctorPatients[0]?.id || null);
  
  const selectedPatient = selectedPatientId ? getPatientById(selectedPatientId) : null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 h-[calc(100vh-10rem)]">
      <Card className="md:col-span-1 lg:col-span-1">
        <CardHeader>
          <CardTitle>Your Patients</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <ScrollArea className="h-[calc(100vh-14rem)]">
            <ul className="space-y-1 p-2">
              {doctorPatients.map(patient => (
                <li key={patient.id}>
                  <button
                    onClick={() => setSelectedPatientId(patient.id)}
                    className={cn(
                      "w-full flex items-center gap-3 text-left p-2 rounded-lg transition-colors",
                      selectedPatientId === patient.id ? "bg-primary/20 text-primary-foreground" : "hover:bg-muted/50"
                    )}
                  >
                    <Avatar className="h-9 w-9">
                      <AvatarImage src={patient.avatarUrl} alt={patient.name} />
                      <AvatarFallback>{patient.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold">{patient.name}</div>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </ScrollArea>
        </CardContent>
      </Card>
      <div className="md:col-span-2 lg:col-span-3">
        <ScrollArea className="h-[calc(100vh-10rem)]">
          <PatientDetails patient={selectedPatient as Patient | null} />
        </ScrollArea>
      </div>
    </div>
  );
}
