'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { ShieldCheck } from "lucide-react";

export default function SettingsPage() {
    return (
        <div className="flex flex-col h-full">
             <header className="sticky top-0 z-10 flex h-[60px] items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-6">
                <h1 className="text-xl font-semibold tracking-tight">Settings</h1>
            </header>
            <main className="flex-1 overflow-auto p-6">
                <div className="max-w-2xl mx-auto space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Notification Preferences</CardTitle>
                        <CardDescription>
                            Choose how you receive reminders and alerts. These are mock settings for demonstration.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between space-x-2 p-4 rounded-lg border">
                            <Label htmlFor="push-notifications" className="flex flex-col space-y-1">
                                <span>Push Notifications</span>
                                <span className="font-normal leading-snug text-muted-foreground">
                                    Receive alerts directly on your device.
                                </span>
                            </Label>
                            <Switch id="push-notifications" defaultChecked />
                        </div>
                         <div className="flex items-center justify-between space-x-2 p-4 rounded-lg border">
                            <Label htmlFor="email-notifications" className="flex flex-col space-y-1">
                                <span>Email Reminders</span>
                                <span className="font-normal leading-snug text-muted-foreground">
                                   Get reminders and summaries sent to your email.
                                </span>
                            </Label>
                            <Switch id="email-notifications" defaultChecked />
                        </div>
                         <div className="flex items-center justify-between space-x-2 p-4 rounded-lg border">
                            <Label htmlFor="sms-notifications" className="flex flex-col space-y-1">
                                <span>SMS/WhatsApp Alerts</span>
                                <span className="font-normal leading-snug text-muted-foreground">
                                    Critical alerts for missed doses sent via text.
                                </span>
                            </Label>
                            <Switch id="sms-notifications" />
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Security & Compliance</CardTitle>
                        <CardDescription>
                            Manage how your data is shared and protected.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between space-x-2 p-4 rounded-lg border bg-secondary/50">
                             <Label htmlFor="data-sharing-consent" className="flex flex-col space-y-1">
                                <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary"/>Data Sharing Consent</span>
                                <span className="font-normal leading-snug text-muted-foreground">
                                   I consent to sharing my adherence data with my assigned doctor and caregivers.
                                </span>
                            </Label>
                            <Switch id="data-sharing-consent" defaultChecked />
                        </div>
                        <div className="text-xs text-muted-foreground p-2">
                           MediTrack Pro is committed to protecting your privacy. All medical information is handled with care, simulating compliance with standards like HIPAA and GDPR. Audit logs for data access are maintained.
                        </div>
                    </CardContent>
                </Card>

                <Button>Save Changes</Button>
                </div>
            </main>
        </div>
    );
}
