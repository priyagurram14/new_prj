'use client';

import React, { useState, useEffect, useMemo } from 'react';
import type { Patient, Prescription } from '@/lib/types';
import { AdherenceChart } from './patient/adherence-chart';
import { SmartPillbox } from './patient/smart-pillbox';
import { UpcomingDoses } from './patient/upcoming-doses';
import { addHours } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import { Confetti } from '@/components/ui/confetti';

interface PatientViewProps {
  patient: Patient;
}

export function PatientView({ patient: initialPatient }: PatientViewProps) {
  const [patient, setPatient] = useState<Patient>(initialPatient);
  const { toast } = useToast();
  const [showConfetti, setShowConfetti] = useState(false);

  const nextPrescription = useMemo(() => {
    if (!patient.prescriptions || patient.prescriptions.length === 0) {
      return null;
    }
    return patient.prescriptions.reduce((next, current) => 
      current.nextDueTime < next.nextDueTime ? current : next
    );
  }, [patient.prescriptions]);

  const handleTakePill = (prescriptionId: string) => {
    setPatient(prevPatient => {
      const newPrescriptions = prevPatient.prescriptions.map(p => {
        if (p.id === prescriptionId) {
          return { ...p, nextDueTime: addHours(new Date(), p.frequencyHours) };
        }
        return p;
      });
      return { ...prevPatient, prescriptions: newPrescriptions };
    });

    const prescription = patient.prescriptions.find(p => p.id === prescriptionId);
    if (prescription) {
        toast({
            title: 'Dose Recorded!',
            description: `You've taken your ${prescription.medication}.`,
        });
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 4000);
    }
  };
  
  // Simulate browser notifications for upcoming doses
  useEffect(() => {
    if (nextPrescription && typeof window !== 'undefined' && 'Notification' in window) {
      const timeToNextDose = nextPrescription.nextDueTime.getTime() - new Date().getTime();
      if (timeToNextDose > 0 && timeToNextDose < 5 * 60 * 1000) { // 5 minutes window
         if (Notification.permission === 'granted') {
           new Notification('Medication Reminder', {
             body: `It's time to take your ${nextPrescription.medication}.`,
             icon: '/icon.png' // You would need to add an icon file in public folder
           });
         }
      }
    }
  }, [nextPrescription]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {showConfetti && <Confetti />}
      <div className="lg:col-span-1 space-y-6">
        <SmartPillbox nextPrescription={nextPrescription} onTakePill={handleTakePill} />
      </div>
      <div className="lg:col-span-2 space-y-6">
        <AdherenceChart patient={patient} />
        <UpcomingDoses prescriptions={patient.prescriptions} />
      </div>
    </div>
  );
}
