import type { CSSProperties, ReactNode } from 'react';
import './AgentGrid.css';

export interface AgentGridProps {
  columns?: number;
  children: ReactNode;
}

/** Card canvas for the agents index. Collapses to fewer columns when narrow. */
export function AgentGrid({ columns = 3, children }: AgentGridProps) {
  return (
    <div className="am-agent-grid" style={{ '--am-agent-grid-columns': columns } as CSSProperties}>
      {children}
    </div>
  );
}
