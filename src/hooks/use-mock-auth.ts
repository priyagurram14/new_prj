import { useState, useMemo } from 'react';
import type { Role, AnyUser } from '@/lib/types';
import { mockUsers } from '@/lib/data';

const roleIds: Record<Role, string> = {
  patient: 'patient1',
  doctor: 'doctor1',
  caregiver: 'caregiver1',
  admin: 'admin1',
};

export function useMockAuth() {
  const [role, setRole] = useState<Role>('patient');

  const currentUser = useMemo(() => {
    return mockUsers[roleIds[role]] as AnyUser;
  }, [role]);

  const switchRole = (newRole: Role) => {
    setRole(newRole);
  };

  return { role, setRole: switchRole, currentUser, users: Object.values(mockUsers) };
}
