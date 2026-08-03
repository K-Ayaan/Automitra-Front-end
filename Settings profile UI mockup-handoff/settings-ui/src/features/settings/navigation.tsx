import type { AppNavItem, SettingsNavItem } from '@/components/layout';
import {
  BellIcon,
  BlocksIcon,
  BuildingIcon,
  ChartIcon,
  HashIcon,
  PhoneIcon,
  PlugIcon,
  SettingsIcon,
  SyncIcon,
  UserIcon,
  UsersIcon,
} from '@/components/ui';

/** Product-level rail. */
export const appNavItems: AppNavItem[] = [
  { id: 'calls', label: 'Calls', icon: <PhoneIcon /> },
  { id: 'contacts', label: 'Contacts', icon: <UsersIcon /> },
  { id: 'crm-sync', label: 'CRM sync', icon: <SyncIcon /> },
  { id: 'analytics', label: 'Analytics', icon: <ChartIcon /> },
  { id: 'settings', label: 'Settings', icon: <SettingsIcon /> },
];

/** Settings sections, in the order the prototypes list them. */
export const settingsNavItems: SettingsNavItem[] = [
  {
    id: 'profile',
    label: 'Profile',
    icon: <UserIcon />,
    children: [
      { id: 'personal-information', label: 'Personal Information' },
      { id: 'security', label: 'Security' },
      { id: 'company-profile', label: 'Company Profile' },
      { id: 'company-branding', label: 'Company Branding' },
    ],
  },
  { id: 'organization', label: 'Organization', icon: <BuildingIcon /> },
  {
    id: 'numbers',
    label: 'Numbers',
    icon: <HashIcon />,
    children: [
      { id: 'compliance', label: 'Compliance' },
      { id: 'phone-numbers', label: 'Phone Numbers' },
    ],
  },
  { id: 'connectors', label: 'Connectors', icon: <PlugIcon /> },
  { id: 'integrations', label: 'Integrations', icon: <BlocksIcon /> },
  { id: 'notifications', label: 'Notifications', icon: <BellIcon /> },
];
