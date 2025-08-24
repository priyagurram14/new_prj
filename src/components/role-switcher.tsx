'use client';
import type { Role, AnyUser } from '@/lib/types';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Users } from 'lucide-react';

interface RoleSwitcherProps {
  currentRole: Role;
  currentUser: AnyUser;
  onRoleChange: (role: Role) => void;
}

export function RoleSwitcher({ currentRole, currentUser, onRoleChange }: RoleSwitcherProps) {
  return (
    <Select value={currentRole} onValueChange={onRoleChange}>
      <SelectTrigger className="w-full md:w-[280px] h-12">
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarImage src={currentUser.avatarUrl} alt={currentUser.name} />
            <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="text-left">
            <div className="font-semibold">{currentUser.name}</div>
            <div className="text-xs text-muted-foreground capitalize">{currentUser.role}</div>
          </div>
        </div>
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="patient">Patient</SelectItem>
        <SelectItem value="doctor">Doctor</SelectItem>
        <SelectItem value="caregiver">Caregiver</SelectItem>
        <SelectItem value="admin">Admin</SelectItem>
      </SelectContent>
    </Select>
  );
}
