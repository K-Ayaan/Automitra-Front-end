import type { ReactNode } from 'react';
import type { AgentConfiguration } from '../../types';
import './AgentConfigPanel.css';

export interface DefinitionItem {
  label: string;
  value: string;
}

export interface DefinitionListProps {
  items: DefinitionItem[];
  /** Gap between entries in px. */
  gap?: number;
}

/** Uppercase eyebrow over a value — the standard read-only field pattern. */
export function DefinitionList({ items, gap = 40 }: DefinitionListProps) {
  return (
    <dl className="am-definition-list" style={{ gap }}>
      {items.map((item) => (
        <div className="am-definition-list__item" key={item.label}>
          <dt className="am-definition-list__label">{item.label}</dt>
          <dd className="am-definition-list__value">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export interface AgentConfigPanelProps {
  configuration: AgentConfiguration;
  /** Right-aligned action, normally an "Edit configuration" button. */
  action?: ReactNode;
}

export function AgentConfigPanel({ configuration, action }: AgentConfigPanelProps) {
  return (
    <section className="am-config-panel">
      <div className="am-config-panel__row">
        <DefinitionList
          items={[
            { label: 'Voice', value: configuration.voice },
            { label: 'Language', value: configuration.language },
            { label: 'Model', value: configuration.model },
            { label: 'Provider', value: configuration.provider },
          ]}
        />
        {action}
      </div>
      <p className="am-config-panel__prompt">{configuration.prompt}</p>
    </section>
  );
}
