'use client';

import React from 'react';
import type { Caregiver, Patient } from '@/lib/types';
import { getCaregiverPatient } from '@/lib/data';
import { PatientView } from './patient-view';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AlertTriangle } from 'lucide-react';
import { Alert, AlertTitle, AlertDescription } from '../ui/alert';

interface CaregiverViewProps {
  caregiver: Caregiver;
}

export function CaregiverView({ caregiver }: CaregiverViewProps) {
  const patient = getCaregiverPatient(caregiver.id);

  if (!patient) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <p>No patient assigned to this caregiver.</p>
        </CardContent>
      </Card>
    );
  }

  // This is a simulation. In a real app, this would come from the backend.
  const missedDosesCount = 2; 

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Monitoring Dashboard for {patient.name}</h1>
      
      {missedDosesCount > 0 && (
        <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Missed Dose Alert!</AlertTitle>
            <AlertDescription>
                {patient.name} has missed {missedDosesCount} doses in the last 24 hours. Please check in with them.
            </AlertDescription>
        </Alert>
      )}

      <PatientView patient={patient} />
    </div>
  );
}
