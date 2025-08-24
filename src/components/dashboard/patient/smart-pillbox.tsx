'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlarmClockCheck, CheckCircle2, Pill } from 'lucide-react';
import type { Prescription } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';

interface SmartPillboxProps {
  nextPrescription: Prescription | null;
  onTakePill: (prescriptionId: string) => void;
}

export function SmartPillbox({ nextPrescription, onTakePill }: SmartPillboxProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);
  
  const handleTakePill = () => {
    if (nextPrescription) {
      onTakePill(nextPrescription.id);
    }
  };

  return (
    <Card className="bg-gradient-to-br from-card to-secondary">
      <CardHeader>
        <CardTitle>Smart Pillbox</CardTitle>
        <CardDescription>Your next scheduled dose. Press the button to log it.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center text-center p-6 gap-4">
        {nextPrescription ? (
          <>
            <div className="relative">
              <div className="absolute -inset-2 bg-primary/20 rounded-full animate-pulse"></div>
               <div className="relative w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center">
                <nextPrescription.icon className="w-12 h-12 text-primary" />
              </div>
            </div>
            <div className='mt-2'>
              <h3 className="text-xl font-bold">{nextPrescription.medication}</h3>
              <p className="text-muted-foreground">{nextPrescription.dosage}</p>
              {mounted && (
                <p className="font-semibold text-primary">
                  Due {formatDistanceToNow(nextPrescription.nextDueTime, { addSuffix: true })}
                </p>
              )}
            </div>
            <Button size="lg" className="w-full mt-4" onClick={handleTakePill}>
              <AlarmClockCheck className="mr-2 h-5 w-5" />
              Take Now
            </Button>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <CheckCircle2 className="w-16 h-16 text-green-500 mb-4" />
            <h3 className="text-xl font-bold">All doses taken!</h3>
            <p className="text-muted-foreground">Great job staying on track. Check back later for your next dose.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
