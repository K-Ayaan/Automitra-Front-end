import { useState } from 'react';
import {
  Button,
  Card,
  EmptyState,
  FilterPill,
  Icon,
  PageHeader,
  Pagination,
  SegmentedControl,
  StatCard,
  StatGrid,
  TextField,
} from '../../components';
import { LEAD_FILTERS, LEAD_STATS, SAMPLE_LEADS } from './data';
import { LeadDrawer } from './LeadDrawer';
import { LeadsTable } from './LeadsTable';
import { useLeads } from './useLeads';
import type { LeadsView } from './types';
import styles from './LeadsPage.module.css';

const VIEW_OPTIONS = [
  { value: 'table' as const, label: 'Table' },
  { value: 'drawer' as const, label: 'Drawer' },
  { value: 'empty' as const, label: 'Empty state' },
];

const PAGE_SIZE = 10;
/** Server-reported total; the sample only carries the first page. */
const TOTAL_LEADS = 1204;

export interface LeadsPageProps {
  /** Which state to render first. Mirrors the design's preview switcher. */
  initialView?: LeadsView;
  /** Hide the design-preview view switcher in a real deployment. */
  showViewSwitcher?: boolean;
}

export function LeadsPage({ initialView = 'table', showViewSwitcher = true }: LeadsPageProps) {
  const {
    leads,
    visibleLeads,
    search,
    setSearch,
    selectedLead,
    selectLead,
    setStage,
    selectedIds,
    toggleSelected,
  } = useLeads({
    // The drawer preview boots with the first lead open.
    initialSelectedId: initialView === 'drawer' ? (SAMPLE_LEADS[0]?.id ?? null) : null,
  });
  const [view, setView] = useState<LeadsView>(initialView);
  const [page, setPage] = useState(1);

  const changeView = (next: LeadsView) => {
    setView(next);
    if (next === 'drawer') selectLead(leads[0]?.id ?? null);
    else if (next === 'empty') selectLead(null);
  };

  const closeDrawer = () => {
    selectLead(null);
    if (view === 'drawer') setView('table');
  };

  const rangeStart = visibleLeads.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const rangeEnd = (page - 1) * PAGE_SIZE + visibleLeads.length;

  return (
    <>
      {showViewSwitcher && (
        <div className={styles.viewSwitcher}>
          <SegmentedControl options={VIEW_OPTIONS} value={view} onChange={changeView} label="Preview state" />
        </div>
      )}

      <PageHeader
        title="Leads"
        description="Manage and follow up with leads captured from calls, WhatsApp, and connectors."
        actions={
          <>
            <Button icon={<Icon name="funnel" size={14} />}>Filter</Button>
            <Button>Export</Button>
            <Button variant="primary" icon={<Icon name="plus" size={14} strokeWidth={1.8} />}>
              Add Lead
            </Button>
          </>
        }
      />

      {view === 'empty' ? (
        <EmptyState
          icon={<Icon name="user" size={40} color="var(--text-secondary)" />}
          title="No leads yet"
          description="Leads from calls, WhatsApp, and your connectors will appear here."
          action={
            <Button variant="primary" size="lg">
              <span className="num">+</span> Add Lead
            </Button>
          }
        />
      ) : (
        <div className={styles.stack}>
          <StatGrid>
            {LEAD_STATS.map((stat) => (
              <StatCard key={stat.label} label={stat.label} value={stat.value} delta={stat.delta} />
            ))}
          </StatGrid>

          <Card padding="14px 18px" className={styles.toolbar}>
            <TextField
              icon={<Icon name="search" size={15} color="var(--text-secondary)" />}
              placeholder="Search leads"
              aria-label="Search leads"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              wrapperClassName={styles.toolbarSearch}
            />
            <div className={styles.toolbarFilters}>
              {LEAD_FILTERS.map((filter) => (
                <FilterPill key={filter.key} label={filter.label} value={filter.value} />
              ))}
            </div>
          </Card>

          <LeadsTable
            leads={visibleLeads}
            onOpenLead={(lead) => selectLead(lead.id)}
            selectedIds={selectedIds}
            onToggleSelected={toggleSelected}
          />

          <Pagination
            page={page}
            pageCount={Math.ceil(TOTAL_LEADS / PAGE_SIZE)}
            onPageChange={setPage}
            summary={`Showing ${rangeStart} to ${rangeEnd} of ${TOTAL_LEADS.toLocaleString('en-US')} leads`}
          />
        </div>
      )}

      <LeadDrawer lead={selectedLead} onClose={closeDrawer} onStageChange={setStage} />
    </>
  );
}
