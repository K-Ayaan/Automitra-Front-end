import type { ReactNode } from 'react';
import { Modal, type ModalProps } from '@/components/Modal';
import { OptionCard, OptionCardList } from '@/components/OptionCard';
import { GridIcon, SparklesIcon, TemplateIcon } from '@/components/Icon';
import type { CreateAgentMethod } from './types';

export interface CreateAgentOption<T extends string = CreateAgentMethod> {
  id: T;
  icon: ReactNode;
  title: string;
  description: string;
  /** Uppercase marker chip, e.g. "Fastest way to launch". */
  badge?: string;
  disabled?: boolean;
}

/** The three start methods exactly as specified in the design. */
export const CREATE_AGENT_OPTIONS: CreateAgentOption[] = [
  {
    id: 'manual',
    icon: <GridIcon size={18} />,
    title: 'Manual setup',
    description: 'Build your agent from scratch, section by section.',
  },
  {
    id: 'template',
    icon: <TemplateIcon size={18} />,
    title: 'Use a template',
    description: 'Start from an industry template and customize it.',
    badge: 'Fastest way to launch',
  },
  {
    id: 'ai',
    icon: <SparklesIcon size={18} />,
    title: 'AI-assisted',
    description: "Describe what you need in one prompt, we'll build it.",
  },
];

export interface CreateAgentModalProps<T extends string = CreateAgentMethod>
  extends Pick<ModalProps, 'open' | 'onClose' | 'position' | 'container'> {
  /** Fired with the chosen option id. */
  onSelect: (method: T) => void;
  /** Override the offered options — defaults to `CREATE_AGENT_OPTIONS`. */
  options?: CreateAgentOption<T>[];
  title?: ReactNode;
  description?: ReactNode;
}

/**
 * "Create an agent" — a dialog offering the three ways to start.
 * Purely presentational: it reports the choice and lets the caller route.
 */
export function CreateAgentModal<T extends string = CreateAgentMethod>({
  open,
  onClose,
  onSelect,
  options,
  title = 'Create an agent',
  description = "Choose how you'd like to start.",
  position,
  container,
}: CreateAgentModalProps<T>) {
  const items = (options ?? (CREATE_AGENT_OPTIONS as unknown as CreateAgentOption<T>[]));

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      description={description}
      width={480}
      position={position}
      container={container}
      closeLabel="Close create agent dialog"
    >
      <OptionCardList>
        {items.map((option) => (
          <OptionCard
            key={option.id}
            icon={option.icon}
            title={option.title}
            description={option.description}
            badge={option.badge}
            disabled={option.disabled}
            onClick={() => onSelect(option.id)}
          />
        ))}
      </OptionCardList>
    </Modal>
  );
}
