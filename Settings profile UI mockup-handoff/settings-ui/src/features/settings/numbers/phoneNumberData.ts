import type { SelectOption } from '@/components/ui';
import type { AvailableNumber, ComplianceSummaryLine, PhoneNumber } from './phoneNumberTypes';

/** Copy from `Settings Numbers Phone Numbers.dc.html`. Replace with your API response. */
export const phoneNumberFixtures: PhoneNumber[] = [
  {
    id: 'in-80-4718-2200',
    countryCode: 'IN',
    number: '+91 80 4718 2200',
    capability: 'voice-whatsapp',
    syncStatus: 'synced',
    assignedTo: 'Rhea Menon',
  },
  {
    id: 'in-98-4500-1182',
    countryCode: 'IN',
    number: '+91 98 4500 1182',
    capability: 'voice-whatsapp',
    syncStatus: 'syncing',
    assignedTo: 'Arjun Shetty',
  },
  {
    id: 'in-22-6109-7744',
    countryCode: 'IN',
    number: '+91 22 6109 7744',
    capability: 'voice',
    syncStatus: 'synced',
  },
  {
    id: 'us-415-555-0142',
    countryCode: 'US',
    number: '+1 (415) 555-0142',
    capability: 'voice',
    syncStatus: 'synced',
    assignedTo: 'Priya Nair',
  },
];

export const complianceSummaryFixture: ComplianceSummaryLine = {
  documentCount: 4,
  approvedOn: '14 Jul 2026',
};

export const availableNumberFixtures: AvailableNumber[] = [
  {
    id: 'in-80-4718-5501',
    number: '+91 80 4718 5501',
    capability: 'voice-whatsapp',
    price: '₹500/month',
  },
  { id: 'in-80-4718-5620', number: '+91 80 4718 5620', capability: 'voice', price: '₹350/month' },
  {
    id: 'in-22-6109-8830',
    number: '+91 22 6109 8830',
    capability: 'voice-whatsapp',
    price: '₹500/month',
  },
  { id: 'in-44-4032-1177', number: '+91 44 4032 1177', capability: 'voice', price: '₹350/month' },
];

export const countryOptions: SelectOption[] = [
  { value: 'IN', label: 'India' },
  { value: 'US', label: 'United States' },
  { value: 'GB', label: 'United Kingdom' },
  { value: 'AE', label: 'United Arab Emirates' },
];
