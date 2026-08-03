import { AudioLines, CodeXml, Mic } from 'lucide-react';
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from '@/components/Icon';
import { cx } from '@/utils/cx';
import styles from './ConfigRail.module.css';

/** Every panel reachable from the create-agent rail. */
export type ConfigTab =
  | 'agent'
  | 'voice'
  | 'prompts'
  | 'llm'
  | 'audio'
  | 'engine'
  | 'call'
  | 'tools';

export const DEVELOPER_TABS: Array<{ id: ConfigTab; label: string }> = [
  { id: 'prompts', label: 'Prompts & messages' },
  { id: 'llm', label: 'LLM' },
  { id: 'audio', label: 'Audio' },
  { id: 'engine', label: 'Engine' },
  { id: 'call', label: 'Call & inbound' },
  { id: 'tools', label: 'Tools & analytics' },
];

/** Rail order, used to decide which steps count as already visited. */
export const TAB_ORDER: ConfigTab[] = [
  'agent',
  'voice',
  'prompts',
  'llm',
  'audio',
  'engine',
  'call',
  'tools',
];

export interface ConfigRailProps {
  active: ConfigTab;
  onChange: (tab: ConfigTab) => void;
  /** Tabs marked with a check. */
  completed?: ConfigTab[];
  /** Developer settings group open state. */
  developerOpen: boolean;
  onDeveloperOpenChange: (open: boolean) => void;
}

export function ConfigRail({
  active,
  onChange,
  completed = [],
  developerOpen,
  onDeveloperOpenChange,
}: ConfigRailProps) {
  const isDone = (tab: ConfigTab) => completed.includes(tab) && tab !== active;

  const primary = [
    { id: 'agent' as const, label: 'Agent', icon: <Mic size={17} strokeWidth={1.5} /> },
    { id: 'voice' as const, label: 'Voice', icon: <AudioLines size={17} strokeWidth={1.5} /> },
  ];

  return (
    <nav className={styles.rail} aria-label="Agent configuration">
      {primary.map((item) => (
        <button
          key={item.id}
          type="button"
          aria-current={active === item.id ? 'page' : undefined}
          className={cx(styles.item, active === item.id && styles.itemActive)}
          onClick={() => onChange(item.id)}
        >
          <span className={styles.itemIcon}>{item.icon}</span>
          <span className={styles.itemLabel}>{item.label}</span>
          {isDone(item.id) ? (
            <span className={styles.check}>
              <CheckIcon size={15} />
            </span>
          ) : null}
        </button>
      ))}

      <div className={styles.divider} />

      <button
        type="button"
        aria-expanded={developerOpen}
        className={cx(styles.groupHeader, !developerOpen && styles.groupHeaderCollapsed)}
        onClick={() => onDeveloperOpenChange(!developerOpen)}
      >
        <span className={styles.itemIcon}>
          <CodeXml size={17} strokeWidth={1.5} />
        </span>
        <span className={styles.itemLabel}>Developer settings</span>
        <span className={styles.check}>
          {developerOpen ? <ChevronUpIcon size={16} /> : <ChevronDownIcon size={16} />}
        </span>
      </button>

      {developerOpen ? (
        <div className={styles.subList}>
          {DEVELOPER_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-current={active === tab.id ? 'page' : undefined}
              className={cx(styles.subItem, active === tab.id && styles.subItemActive)}
              onClick={() => onChange(tab.id)}
            >
              <span className={styles.itemLabel}>{tab.label}</span>
              {isDone(tab.id) ? (
                <span className={styles.check}>
                  <CheckIcon size={14} />
                </span>
              ) : null}
            </button>
          ))}
        </div>
      ) : (
        <div className={styles.groupHint}>LLM, audio, call behavior, and more.</div>
      )}
    </nav>
  );
}
