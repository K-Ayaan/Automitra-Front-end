import type { SelectOption } from '@/components/ui';
import type { InviteValues, Member, Permission } from './types';

/** Copy from `Settings Organization.dc.html`. Replace with your API response. */
export const memberFixtures: Member[] = [
  {
    id: 'rhea-menon',
    name: 'Rhea Menon',
    email: 'rhea.menon@automitra.ai',
    initials: 'RM',
    role: 'Admin',
    status: 'active',
    lastActive: '2 hours ago',
  },
  {
    id: 'arjun-shetty',
    name: 'Arjun Shetty',
    email: 'arjun.shetty@automitra.ai',
    initials: 'AS',
    role: 'Member',
    status: 'active',
    lastActive: '5 hours ago',
  },
  {
    id: 'priya-nair',
    name: 'Priya Nair',
    email: 'priya.nair@automitra.ai',
    initials: 'PN',
    role: 'Member',
    status: 'active',
    lastActive: 'Yesterday',
  },
  {
    id: 'daniel-okoye',
    name: 'Daniel Okoye',
    email: 'daniel.okoye@automitra.ai',
    initials: 'DO',
    role: 'Viewer',
    status: 'invited',
    lastActive: 'Never',
  },
  {
    id: 'meera-iyer',
    name: 'Meera Iyer',
    email: 'meera.iyer@automitra.ai',
    initials: 'MI',
    role: 'Member',
    status: 'invited',
    lastActive: 'Never',
  },
  {
    id: 'sam-whitfield',
    name: 'Sam Whitfield',
    email: 'sam.whitfield@automitra.ai',
    initials: 'SW',
    role: 'Viewer',
    status: 'deactivated',
    lastActive: '3 weeks ago',
  },
];

export const permissionOptions: Permission[] = [
  { id: 'make-calls', label: 'Make calls' },
  { id: 'view-call-logs', label: 'View call logs' },
  { id: 'manage-numbers', label: 'Manage numbers' },
  { id: 'edit-crm-sync', label: 'Edit CRM sync' },
  { id: 'invite-members', label: 'Invite members' },
  { id: 'view-analytics', label: 'View analytics' },
  { id: 'view-billing', label: 'View billing' },
  { id: 'manage-billing', label: 'Manage billing & plan' },
];

export const roleOptions: SelectOption[] = [
  { value: 'Admin', label: 'Admin' },
  { value: 'Member', label: 'Member' },
  { value: 'Viewer', label: 'Viewer' },
];

/** Defaults the prototype's invite dialog opens with. */
export const defaultInviteValues: InviteValues = {
  email: '',
  title: '',
  role: 'Member',
  permissions: ['make-calls', 'view-call-logs', 'edit-crm-sync'],
};
