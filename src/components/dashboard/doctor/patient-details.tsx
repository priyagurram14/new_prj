'use client';
import type { Patient } from '@/lib/types';
import { AdherenceChart } from '../patient/adherence-chart';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';
import { useState } from 'react';
import { getMedicationAdherenceInsights } from '@/ai/flows/medication-adherence-insights';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

interface PatientDetailsProps {
    patient: Patient | null;
}

export function PatientDetails({ patient }: PatientDetailsProps) {
    const [insights, setInsights] = useState<Awaited<ReturnType<typeof getMedicationAdherenceInsights>> | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    
    if (!patient) {
        return (
            <Card className="h-full flex items-center justify-center">
                <CardContent className="text-center">
                    <p className="text-lg font-medium">Select a patient</p>
                    <p className="text-muted-foreground">Choose a patient from the list to view their details.</p>
                </CardContent>
            </Card>
        )
    }

    const handleGenerateInsights = async () => {
        setIsLoading(true);
        setError(null);
        setInsights(null);
        try {
            const result = await getMedicationAdherenceInsights({
                patientId: patient.id,
                timePeriod: 'last 7 days'
            });
            setInsights(result);
        } catch (e) {
            setError('Failed to generate AI insights. Please try again.');
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold">Details for {patient.name}</h2>
            <AdherenceChart patient={patient} />
            <Card>
                <CardHeader>
                    <CardTitle>AI-Powered Insights</CardTitle>
                    <CardDescription>Generate adherence insights and prescription adjustment suggestions.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button onClick={handleGenerateInsights} disabled={isLoading}>
                        <Sparkles className="mr-2 h-4 w-4" />
                        {isLoading ? 'Generating...' : 'Generate Insights'}
                    </Button>

                    {isLoading && (
                        <div className="space-y-4 mt-4">
                            <Skeleton className="h-8 w-1/4" />
                            <Skeleton className="h-16 w-full" />
                            <Skeleton className="h-8 w-1/4" />
                            <Skeleton className="h-12 w-full" />
                        </div>
                    )}

                    {error && (
                         <Alert variant="destructive" className="mt-4">
                            <AlertTitle>Error</AlertTitle>
                            <AlertDescription>{error}</AlertDescription>
                        </Alert>
                    )}

                    {insights && (
                        <div className="space-y-6 mt-6 text-sm">
                            <div>
                                <h4 className="font-semibold mb-1">Adherence Summary</h4>
                                <p className="text-muted-foreground">{insights.adherenceSummary}</p>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-1">Missed Doses Trend</h4>
                                <p className="text-muted-foreground">{insights.missedDosesTrend}</p>
                            </div>
                             <div>
                                <h4 className="font-semibold mb-1">Most Skipped Medicines</h4>
                                <p className="text-muted-foreground">{insights.mostSkippedMedicines}</p>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-1">Suggested Adjustments</h4>
                                <p className="text-muted-foreground">{insights.suggestedPrescriptionAdjustments}</p>
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
