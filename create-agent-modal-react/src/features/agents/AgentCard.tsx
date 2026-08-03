import type { HTMLAttributes, KeyboardEvent, ReactNode } from 'react';
import { Badge } from '@/components/Badge';
import { Card, CardDivider } from '@/components/Card';
import { cx } from '@/utils/cx';
import type { Agent } from './types';
import styles from './AgentCard.module.css';

export interface AgentCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  agent: Agent;
  /** Optional glyph for the avatar tile; blank tile when omitted (as designed). */
  avatar?: ReactNode;
  onSelect?: (agent: Agent) => void;
}

export function AgentCard({ agent, avatar, onSelect, className, ...rest }: AgentCardProps) {
  // Only becomes interactive when a handler is supplied — and then it takes
  // keyboard activation too, not just clicks.
  const interactive = onSelect
    ? {
        role: 'button',
        tabIndex: 0,
        style: { cursor: 'pointer' },
        onClick: () => onSelect(agent),
        onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            onSelect(agent);
          }
        },
      }
    : {};

  return (
    <Card className={cx(className)} {...interactive} {...rest}>
      <div className={styles.top}>
        <div className={styles.avatar}>{avatar}</div>
        <Badge variant="outline">{agent.status}</Badge>
      </div>
      <div className={styles.name}>{agent.name}</div>
      <div className={styles.type}>{agent.type}</div>
      <CardDivider />
      <div className={styles.stats}>
        <span>{agent.calls} calls</span>
        <span>{agent.rate} connected</span>
      </div>
    </Card>
  );
}

export interface AgentGridProps extends HTMLAttributes<HTMLDivElement> {
  agents: Agent[];
  onSelectAgent?: (agent: Agent) => void;
}

/** Three-up card grid, collapsing to two and one column on narrow canvases. */
export function AgentGrid({ agents, onSelectAgent, className, ...rest }: AgentGridProps) {
  return (
    <div className={cx(styles.grid, className)} {...rest}>
      {agents.map((agent) => (
        <AgentCard key={agent.id} agent={agent} onSelect={onSelectAgent} />
      ))}
    </div>
  );
}
