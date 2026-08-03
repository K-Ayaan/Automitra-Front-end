import {
  ActivityIcon,
  CheckCircleIcon,
  ClockIcon,
  DownloadIcon,
  PhoneIcon,
  PlusIcon,
  RefreshIcon,
} from '../../components/icons';
import { PageHeader } from '../../components/layout';
import { Button, IconButton, Pagination, StatCard, StatCardGrid } from '../../components/ui';
import { CallDetailDrawer } from './CallDetailDrawer';
import { CallFilters } from './CallFilters';
import { CallsTable } from './CallsTable';
import type { Call, CallStats, CallStatusFilter } from './types';
import './CallHistoryPage.css';

export interface CallHistoryPageProps {
  /** Rows for the current page only. */
  calls: readonly Call[];
  stats: CallStats;

  search: string;
  onSearchChange: (value: string) => void;
  status: CallStatusFilter;
  onStatusChange: (value: CallStatusFilter) => void;

  /** 1-based. */
  page: number;
  pageSize: number;
  pageCount: number;
  /** Rows across all pages, used for the "Showing x to y of N" summary. */
  totalCount: number;
  onPageChange: (page: number) => void;

  selectedCall: Call | null;
  onSelectCall: (call: Call) => void;
  onCloseDetail: () => void;

  onNewCall?: () => void;
  onExport?: () => void;
  onRefresh?: () => void;
  onDownloadRecording?: (call: Call) => void;
}

/**
 * Controlled Call History screen. All state lives with the caller, so the same
 * component backs the local-state demo and a server-paginated deployment.
 */
export function CallHistoryPage({
  calls,
  stats,
  search,
  onSearchChange,
  status,
  onStatusChange,
  page,
  pageSize,
  pageCount,
  totalCount,
  onPageChange,
  selectedCall,
  onSelectCall,
  onCloseDetail,
  onNewCall,
  onExport,
  onRefresh,
  onDownloadRecording,
}: CallHistoryPageProps) {
  const rangeStart = totalCount === 0 ? 0 : (page - 1) * pageSize + 1;
  const rangeEnd = Math.min(page * pageSize, totalCount);
  const summary = `Showing ${rangeStart} to ${rangeEnd} of ${totalCount} calls`;

  return (
    <>
      <PageHeader
        title="Call History"
        actions={
          <>
            <IconButton size="lg" label="Export" onClick={onExport}>
              <DownloadIcon size={17} />
            </IconButton>
            <IconButton size="lg" label="Refresh" onClick={onRefresh}>
              <RefreshIcon size={17} />
            </IconButton>
            <Button icon={<PlusIcon size={15} />} onClick={onNewCall}>
              New Call
            </Button>
          </>
        }
      />

      <StatCardGrid>
        <StatCard label="Total Calls" value={stats.totalCalls} icon={<PhoneIcon size={17} />} />
        <StatCard label="Completed" value={stats.completed} icon={<CheckCircleIcon size={17} />} />
        <StatCard label="Active" value={stats.active} icon={<ActivityIcon size={17} />} />
        <StatCard label="Avg Duration" value={stats.avgDuration} icon={<ClockIcon size={17} />} />
      </StatCardGrid>

      <CallFilters
        search={search}
        onSearchChange={onSearchChange}
        status={status}
        onStatusChange={onStatusChange}
      />

      <div className="am-call-history__table">
        <CallsTable
          calls={calls}
          selectedCallId={selectedCall?.id ?? null}
          onSelectCall={onSelectCall}
          emptyMessage="No calls match these filters."
          footer={
            <Pagination
              page={page}
              pageCount={pageCount}
              onPageChange={onPageChange}
              summary={summary}
            />
          }
        />
      </div>

      <CallDetailDrawer
        call={selectedCall}
        onClose={onCloseDetail}
        onDownloadRecording={onDownloadRecording}
      />
    </>
  );
}
