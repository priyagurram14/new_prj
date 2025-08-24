# **App Name**: MediTrack Pro

## Core Features:

- Scheduler-Driven Reminders: Scheduler-Driven Architecture: Utilize a background job scheduler to trigger reminders actively instead of relying on user-pulled reminders.  The next_due_time should be auto-updated after each dose.
- Prescription Time Tracking: Store next_due_time per prescription and auto-update after each dose.
- Patient Notification System: Patients receive push/browser notifications even if they’re not logged in. The dashboard visualizes adherence history, instead of real-time checks.
- Communication API Integration: Integrate with communication APIs like Twilio, Vonage, Meta WhatsApp API for SMS/WhatsApp, SendGrid, PHPMailer for Email, and Firebase Cloud Messaging (FCM) for push notifications to deliver reminders.
- IoT Smart Pillbox Simulation: Simulate a smart pill dispenser with a 'pill taken' button; pressing it updates reminder_logs via API. If not pressed, mark dose as missed and notify caregiver.
- Role-Based Expansion: Implement Role-Based Access:  Implement a Caregiver Mode where a family member gets notifications if the patient skips a dose, a Doctor Mode where doctors see adherence charts of patients over time and can adjust prescriptions and a Clinic Admin Mode to track overall compliance statistics for patients.
- Analytics and Health Insights: Implement health insights and data collection of medication adherence; collect % adherence per prescription, missed doses trends, which medicines are skipped the most. Present aggregate reports and suggestions using a toolchain connected to SQL, in a dashboard.
- Security & Compliance: Apply data security and compliance with encrypted SQL fields for medical info, role-based access (JWT auth), audit logs of all updates (SQL triggers), and HIPAA/GDPR-style 'consent for sharing'.

## Style Guidelines:

- Primary color: Soft blue (#90AFC5) to evoke a sense of calmness and trust.
- Background color: Light gray (#F0F4F7), offering a clean and modern look with high readability.
- Accent color: Deep purple (#55425A) to highlight key interactive elements and notifications.
- Body and headline font: 'Inter', a sans-serif, is recommended for body text and headlines for its clean, modern look and excellent readability on screens.
- Code font: 'Source Code Pro' for displaying code snippets.
- Use clear and recognizable icons to represent different medication types, dosages, and reminders.  Color-code these icons for quick identification.
- Employ a clean, intuitive layout that prioritizes easy navigation and readability, including clear hierarchical arrangement of information.
- Subtle, non-intrusive animations to provide feedback on user interactions, such as acknowledging a pill taken or displaying new notifications.