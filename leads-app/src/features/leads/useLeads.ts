import { useCallback, useMemo, useState } from 'react';
import { SAMPLE_LEADS } from './data';
import type { Lead, LeadStage } from './types';

export interface UseLeadsResult {
  leads: readonly Lead[];
  /** `leads` narrowed by the current search term. */
  visibleLeads: Lead[];
  search: string;
  setSearch: (search: string) => void;
  selectedLead: Lead | null;
  selectLead: (id: number | null) => void;
  setStage: (id: number, stage: LeadStage) => void;
  selectedIds: ReadonlySet<number>;
  toggleSelected: (id: number) => void;
}

export interface UseLeadsOptions {
  /** Source rows. Swap in server data — nothing here assumes the sample. */
  leads?: readonly Lead[];
  /** Opens a lead's detail panel on first render. */
  initialSelectedId?: number | null;
}

/**
 * Leads list state: search, row selection, the open detail record, and stage
 * edits.
 */
export function useLeads({
  leads: initialLeads = SAMPLE_LEADS,
  initialSelectedId = null,
}: UseLeadsOptions = {}): UseLeadsResult {
  const [leads, setLeads] = useState<readonly Lead[]>(initialLeads);
  const [search, setSearch] = useState('');
  const [selectedLeadId, setSelectedLeadId] = useState<number | null>(initialSelectedId);
  const [selectedIds, setSelectedIds] = useState<ReadonlySet<number>>(() => new Set());

  const visibleLeads = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return [...leads];
    return leads.filter(
      (lead) =>
        lead.name.toLowerCase().includes(query) || lead.company.toLowerCase().includes(query),
    );
  }, [leads, search]);

  const selectedLead = useMemo(
    () => leads.find((lead) => lead.id === selectedLeadId) ?? null,
    [leads, selectedLeadId],
  );

  const setStage = useCallback((id: number, stage: LeadStage) => {
    setLeads((current) => current.map((lead) => (lead.id === id ? { ...lead, stage } : lead)));
  }, []);

  const toggleSelected = useCallback((id: number) => {
    setSelectedIds((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  return {
    leads,
    visibleLeads,
    search,
    setSearch,
    selectedLead,
    selectLead: setSelectedLeadId,
    setStage,
    selectedIds,
    toggleSelected,
  };
}
