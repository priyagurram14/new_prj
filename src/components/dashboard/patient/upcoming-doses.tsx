'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import type { Prescription } from '@/lib/types';
import { format } from 'date-fns';
import { useEffect, useState } from 'react';

interface UpcomingDosesProps {
  prescriptions: Prescription[];
}

export function UpcomingDoses({ prescriptions }: UpcomingDosesProps) {
  const sortedPrescriptions = [...prescriptions].sort((a, b) => a.nextDueTime.getTime() - b.nextDueTime.getTime());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);


  return (
    <Card>
      <CardHeader>
        <CardTitle>Upcoming Doses</CardTitle>
        <CardDescription>Your medication schedule for today and tomorrow.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {sortedPrescriptions.map(p => (
            <li key={p.id} className="flex items-center space-x-4">
              <div className="bg-secondary p-3 rounded-full">
                <p.icon className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-grow">
                <p className="font-semibold">{p.medication}</p>
                <p className="text-sm text-muted-foreground">{p.dosage}</p>
              </div>
              <div className="text-right">
                 {mounted ? (
                  <>
                    <p className="font-semibold">{format(p.nextDueTime, 'h:mm a')}</p>
                    <p className="text-sm text-muted-foreground">{format(p.nextDueTime, 'MMM d')}</p>
                  </>
                 ) : (
                  <>
                    <p className="font-semibold">--:-- --</p>
                    <p className="text-sm text-muted-foreground">--- -</p>
                  </>
                 )}
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
