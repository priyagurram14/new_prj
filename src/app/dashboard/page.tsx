'use client';
import { useMockAuth } from '@/hooks/use-mock-auth';
import { PatientView } from '@/components/dashboard/patient-view';
import type { Patient, Doctor, Caregiver, Admin } from '@/lib/types';
import { DoctorView } from '@/components/dashboard/doctor-view';
import { CaregiverView } from '@/components/dashboard/caregiver-view';
import { AdminView } from '@/components/dashboard/admin-view';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { RoleSwitcher } from '@/components/role-switcher';

export default function DashboardPage() {
  const { role, setRole, currentUser } = useMockAuth();

  const renderContent = () => {
    switch (role) {
      case 'patient':
        return <PatientView patient={currentUser as Patient} />;
      case 'doctor':
        return <DoctorView doctor={currentUser as Doctor} />;
      case 'caregiver':
        return <CaregiverView caregiver={currentUser as Caregiver} />;
      case 'admin':
        return <AdminView />;
      default:
        return <div>Select a role</div>;
    }
  };

  const getTitle = () => {
    switch (role) {
      case 'patient':
        return 'Patient Dashboard';
      case 'doctor':
        return 'Doctor Dashboard';
      case 'caregiver':
        return 'Caregiver Dashboard';
      case 'admin':
        return 'Admin Analytics';
      default:
        return 'Dashboard';
    }
  }

  return (
    <div className="flex flex-col h-full">
      <header className="sticky top-0 z-10 flex h-[60px] items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-6">
         <SidebarTrigger className="md:hidden" />
         <div className="flex-1">
          <h1 className="text-xl font-semibold tracking-tight">{getTitle()}</h1>
        </div>
        <RoleSwitcher currentRole={role} currentUser={currentUser} onRoleChange={setRole} />
      </header>
      <main className="flex-1 overflow-auto p-6">
        {renderContent()}
      </main>
    </div>
  );
}
