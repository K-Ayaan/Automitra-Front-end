import { Card, SearchInput, Select, type SelectOption } from '../../components/ui';
import type { CallStatusFilter } from './types';
import './CallFilters.css';

export const CALL_STATUS_OPTIONS: readonly SelectOption<CallStatusFilter>[] = [
  { value: 'all', label: 'All Statuses' },
  { value: 'completed', label: 'Completed' },
  { value: 'active', label: 'Active' },
  { value: 'cancelled', label: 'Cancelled' },
  { value: 'failed', label: 'Failed' },
  { value: 'no-answer', label: 'No answer' },
];

export interface CallFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  status: CallStatusFilter;
  onStatusChange: (value: CallStatusFilter) => void;
}

export function CallFilters({ search, onSearchChange, status, onStatusChange }: CallFiltersProps) {
  return (
    <Card title="Filter Calls" className="am-call-filters">
      <div className="am-call-filters__row">
        <SearchInput
          value={search}
          onValueChange={onSearchChange}
          label="Search calls"
          placeholder="Search by name or phone number..."
        />
        <Select
          label="Filter by status"
          value={status}
          onValueChange={onStatusChange}
          options={CALL_STATUS_OPTIONS}
          width={180}
        />
      </div>
    </Card>
  );
}
