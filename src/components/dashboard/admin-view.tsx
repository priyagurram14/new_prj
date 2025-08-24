'use client';
import { BarChart, Users, Percent, TrendingDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Bar, BarChart as RechartsBarChart, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';
import { useState } from 'react';
import { generateAdherenceReport } from '@/ai/flows/aggregate-reports-suggestions';
import { getMockData } from '@/lib/data';
import { Skeleton } from '../ui/skeleton';
import { Alert, AlertTitle, AlertDescription } from '../ui/alert';

const chartData = [
  { month: 'January', adherence: 82 },
  { month: 'February', adherence: 85 },
  { month: 'March', adherence: 81 },
  { month: 'April', adherence: 78 },
  { month: 'May', adherence: 88 },
  { month: 'June', adherence: 92 },
];

const chartConfig = {
  adherence: {
    label: 'Adherence',
    color: 'hsl(var(--chart-1))',
  },
};

export function AdminView() {
  const { patients } = getMockData();
  const [report, setReport] = useState<Awaited<ReturnType<typeof generateAdherenceReport>> | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateReport = async () => {
    setIsLoading(true);
    setError(null);
    setReport(null);
    try {
      const adherenceData = JSON.stringify(patients.map(p => ({ id: p.id, adherence: p.adherence })));
      const result = await generateAdherenceReport({
        patientId: 'all_patients', // Special identifier for aggregate report
        adherenceData,
      });
      setReport(result);
    } catch (e) {
      setError('Failed to generate AI report. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Patients</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{patients.length}</div>
            <p className="text-xs text-muted-foreground">Currently monitored</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overall Adherence</CardTitle>
            <Percent className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">84.5%</div>
            <p className="text-xs text-muted-foreground">+2.1% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Most Skipped Med</CardTitle>
            <TrendingDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Metformin</div>
            <p className="text-xs text-muted-foreground">Represents 25% of missed doses</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Clinic Adherence Trend</CardTitle>
            <CardDescription>Monthly adherence rate across all patients.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height={300}>
                <RechartsBarChart data={chartData} accessibilityLayer>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey="month" tickLine={false} tickMargin={10} axisLine={false} />
                  <YAxis tickLine={false} axisLine={false} unit="%" />
                  <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                  <Bar dataKey="adherence" fill="var(--color-adherence)" radius={4} />
                </RechartsBarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>AI-Generated Aggregate Report</CardTitle>
            <CardDescription>Generate a summary of clinic-wide adherence and get suggestions.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={handleGenerateReport} disabled={isLoading}>
              <Sparkles className="mr-2 h-4 w-4" />
              {isLoading ? 'Generating Report...' : 'Generate Clinic Report'}
            </Button>
            {isLoading && (
              <div className="space-y-4 mt-4">
                <Skeleton className="h-8 w-1/3" />
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-8 w-1/3" />
                <Skeleton className="h-16 w-full" />
              </div>
            )}
            {error && (
              <Alert variant="destructive" className="mt-4">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            {report && (
              <div className="space-y-6 mt-6 text-sm">
                <div>
                  <h4 className="font-semibold mb-1">Adherence Report</h4>
                  <p className="text-muted-foreground whitespace-pre-wrap">{report.report}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Improvement Suggestions</h4>
                  <p className="text-muted-foreground whitespace-pre-wrap">{report.suggestions}</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
