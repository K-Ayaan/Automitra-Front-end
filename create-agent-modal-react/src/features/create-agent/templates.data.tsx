import type { ReactNode } from 'react';
import {
  Bell,
  CreditCard,
  FileText,
  GraduationCap,
  HeartPulse,
  IndianRupee,
  ShoppingCart,
  Truck,
  UserRoundPlus,
} from 'lucide-react';

export type TemplateChannel = 'outbound' | 'inbound' | 'webcall';

export interface Industry {
  id: string;
  label: string;
  icon: ReactNode;
}

export interface AgentTemplate {
  id: string;
  industryId: string;
  channel: TemplateChannel;
  icon: ReactNode;
  title: string;
  description: string;
  /** Values applied to the draft when this template is chosen. */
  preset: { name: string; context: string };
}

export const INDUSTRIES: Industry[] = [
  { id: 'logistics', label: 'Logistics', icon: <Truck size={17} strokeWidth={1.5} /> },
  { id: 'healthcare', label: 'Healthcare', icon: <HeartPulse size={17} strokeWidth={1.5} /> },
  { id: 'financial', label: 'Financial', icon: <IndianRupee size={17} strokeWidth={1.5} /> },
  { id: 'education', label: 'Education', icon: <GraduationCap size={17} strokeWidth={1.5} /> },
  {
    id: 'hr',
    label: 'HR & recruitment',
    icon: <UserRoundPlus size={17} strokeWidth={1.5} />,
  },
  { id: 'ecommerce', label: 'eCommerce', icon: <ShoppingCart size={17} strokeWidth={1.5} /> },
];

/** The four Financial · Outbound templates shown in the design, plus a few
 *  siblings so the industry and channel filters have something to switch to. */
export const TEMPLATES: AgentTemplate[] = [
  {
    id: 'emi-reminder',
    industryId: 'financial',
    channel: 'outbound',
    icon: <Bell size={17} strokeWidth={1.5} />,
    title: 'Upcoming EMI reminder (pre-due)',
    description:
      'Automated courtesy call for upcoming EMI payments to ensure timely collection.',
    preset: {
      name: 'EMI reminder',
      context:
        'Call customers a few days before their EMI is due, confirm the amount and date, and ' +
        'offer to send a payment link.',
    },
  },
  {
    id: 'ndr-resolution',
    industryId: 'financial',
    channel: 'outbound',
    icon: <Truck size={17} strokeWidth={1.5} />,
    title: 'NDR delivery resolution',
    description: 'Reschedules failed deliveries or confirms cancellations to minimize RTO.',
    preset: {
      name: 'NDR resolution',
      context:
        'Call customers whose delivery failed, confirm the address, and reschedule or cancel ' +
        'the shipment.',
    },
  },
  {
    id: 'credit-card-lead',
    industryId: 'financial',
    channel: 'outbound',
    icon: <CreditCard size={17} strokeWidth={1.5} />,
    title: 'Credit card lead qualification',
    description: 'Qualifies pre-approved leads and confirms interest in credit card offers.',
    preset: {
      name: 'Credit card qualification',
      context:
        'Call pre-approved leads, confirm eligibility details, and gauge interest in the card ' +
        'offer before handing off to an agent.',
    },
  },
  {
    id: 'loan-qualification',
    industryId: 'financial',
    channel: 'outbound',
    icon: <FileText size={17} strokeWidth={1.5} />,
    title: 'Pre-approved loan qualification',
    description: 'Verifies eligibility for pre-approved loans and sends an application link.',
    preset: {
      name: 'Loan qualification',
      context:
        'Verify the caller against pre-approval criteria and send an application link if they ' +
        'qualify.',
    },
  },
  {
    id: 'payment-status-line',
    industryId: 'financial',
    channel: 'inbound',
    icon: <Bell size={17} strokeWidth={1.5} />,
    title: 'Payment status line',
    description: 'Answers inbound questions about due dates, balances, and payment methods.',
    preset: {
      name: 'Payment status line',
      context:
        'Answer inbound questions about outstanding balances, due dates, and how to pay.',
    },
  },
  {
    id: 'delivery-status',
    industryId: 'logistics',
    channel: 'inbound',
    icon: <Truck size={17} strokeWidth={1.5} />,
    title: 'Delivery status line',
    description: 'Answers "where is my order" calls using live shipment tracking.',
    preset: {
      name: 'Delivery status line',
      context: 'Answer inbound tracking questions and offer to reschedule a delivery.',
    },
  },
  {
    id: 'appointment-reminders',
    industryId: 'healthcare',
    channel: 'outbound',
    icon: <Bell size={17} strokeWidth={1.5} />,
    title: 'Appointment reminders',
    description: 'Confirms upcoming appointments and offers to reschedule.',
    preset: {
      name: 'Appointment reminders',
      context:
        'Remind patients of an upcoming appointment, confirm attendance, and reschedule if ' +
        'needed.',
    },
  },
  {
    id: 'front-desk',
    industryId: 'healthcare',
    channel: 'inbound',
    icon: <HeartPulse size={17} strokeWidth={1.5} />,
    title: 'Front desk reception',
    description: 'Books appointments and answers questions about services and hours.',
    preset: {
      name: 'Front desk reception',
      context:
        'Answer inbound calls for a clinic, book appointments, and answer questions about ' +
        'services and opening hours.',
    },
  },
];
