import { useMemo, useState } from 'react';
import { formatDuration } from '../../utils/format';
import type { Call, CallStats, CallStatusFilter } from './types';

/** Ignores spaces and punctuation so "+971 50" matches "+97150" and vice versa. */
function normalisePhone(value: string): string {
  return value.replace(/[^\d+]/g, '');
}

export function matchesSearch(call: Call, query: string): boolean {
  const term = query.trim().toLowerCase();
  if (!term) return true;

  const name = call.contactName?.toLowerCase() ?? '';
  const agent = call.agentName.toLowerCase();
  if (name.includes(term) || agent.includes(term)) return true;

  const digits = normalisePhone(term);
  return digits.length > 0 && normalisePhone(call.phoneNumber).includes(digits);
}

/** Totals for the KPI row. Average duration covers completed calls only. */
export function computeCallStats(calls: readonly Call[]): CallStats {
  const completed = calls.filter((call) => call.status === 'completed');
  const totalSeconds = completed.reduce((sum, call) => sum + (call.durationSeconds ?? 0), 0);

  return {
    totalCalls: calls.length,
    completed: completed.length,
    active: calls.filter((call) => call.status === 'active').length,
    avgDuration: formatDuration(completed.length === 0 ? 0 : totalSeconds / completed.length),
  };
}

export interface UseCallHistoryOptions {
  calls: readonly Call[];
  pageSize?: number;
}

/**
 * Client-side search, status filter, pagination and row selection.
 * Swap this for a server-backed hook — `CallHistoryPage` only consumes its output.
 */
export function useCallHistory({ calls, pageSize = 10 }: UseCallHistoryOptions) {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<CallStatusFilter>('all');
  const [page, setPage] = useState(1);
  const [selectedCallId, setSelectedCallId] = useState<string | null>(null);

  const filtered = useMemo(
    () =>
      calls.filter(
        (call) => (status === 'all' || call.status === status) && matchesSearch(call, search),
      ),
    [calls, search, status],
  );

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  // Clamp rather than store: a filter change can strand the page past the last one.
  const currentPage = Math.min(page, pageCount);
  const pageItems = useMemo(
    () => filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize),
    [filtered, currentPage, pageSize],
  );

  const stats = useMemo(() => computeCallStats(calls), [calls]);

  const selectedCall = useMemo(
    () => calls.find((call) => call.id === selectedCallId) ?? null,
    [calls, selectedCallId],
  );

  return {
    search,
    setSearch: (value: string) => {
      setSearch(value);
      setPage(1);
    },
    status,
    setStatus: (value: CallStatusFilter) => {
      setStatus(value);
      setPage(1);
    },
    page: currentPage,
    pageSize,
    pageCount,
    setPage: (next: number) => setPage(Math.min(Math.max(1, next), pageCount)),
    calls: pageItems,
    totalCount: filtered.length,
    stats,
    selectedCall,
    selectCall: (call: Call) => setSelectedCallId(call.id),
    clearSelection: () => setSelectedCallId(null),
  };
}
