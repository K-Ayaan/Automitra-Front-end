import { useRef, useState } from 'react';
import { Avatar } from '../primitives/Avatar';
import { IconButton } from '../primitives/IconButton';
import { Menu, type MenuEntry } from '../primitives/Menu';
import { StatusDot } from '../primitives/StatusIndicator';
import { TooltipChip } from '../primitives/TooltipChip';
import { BookmarkIcon, BotIcon, MoreVerticalIcon, PhoneIcon, SettingsIcon, TrashIcon } from '../icons';
import { useDismissable } from '../../hooks/useDismissable';
import { agentStatusLabel, agentStatusTone, type Agent } from '../../types';
import './AgentCard.css';

export interface AgentCardProps {
  agent: Agent;
  /** Opening the card — the whole surface is the target. */
  onOpen?: (agent: Agent) => void;
  onCall?: (agent: Agent) => void;
  onSettings?: (agent: Agent) => void;
  onSaveAsTemplate?: (agent: Agent) => void;
  onDelete?: (agent: Agent) => void;
  /** Controlled kebab state, so only one card's menu is ever open. */
  menuOpen?: boolean;
  onMenuOpenChange?: (open: boolean) => void;
  /** Label shown beside the call button on hover/focus. `null` hides it. */
  callHint?: string | null;
  /** Pins the call hint open — used to capture the state in design reviews. */
  callHintPinned?: boolean;
}

export function AgentCard({
  agent,
  onOpen,
  onCall,
  onSettings,
  onSaveAsTemplate,
  onDelete,
  menuOpen = false,
  onMenuOpenChange,
  callHint = 'Call',
  callHintPinned = false,
}: AgentCardProps) {
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [callHintVisible, setCallHintVisible] = useState(false);

  useDismissable(menuOpen, [menuRef, triggerRef], () => onMenuOpenChange?.(false));

  const closeThen = (action?: (agent: Agent) => void) => () => {
    onMenuOpenChange?.(false);
    action?.(agent);
  };

  const menuItems: MenuEntry[] = [
    { id: 'settings', label: 'Settings', icon: <SettingsIcon size={16} />, onSelect: closeThen(onSettings) },
    {
      id: 'save-as-template',
      label: 'Save as template',
      icon: <BookmarkIcon />,
      onSelect: closeThen(onSaveAsTemplate),
    },
    { type: 'divider', id: 'divider-1' },
    { id: 'delete', label: 'Delete', icon: <TrashIcon />, emphasis: 'strong', onSelect: closeThen(onDelete) },
  ];

  return (
    <article
      className="am-agent-card"
      onClick={() => onOpen?.(agent)}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget) return;
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onOpen?.(agent);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`Open ${agent.name}`}
    >
      <div className="am-agent-card__header">
        <Avatar size={40} shape="circle">
          <BotIcon size={19} />
        </Avatar>

        <div className="am-agent-card__identity">
          <span className="am-agent-card__name">{agent.name}</span>
          <StatusDot tone={agentStatusTone[agent.status]} label={agentStatusLabel[agent.status]} />
        </div>

        <IconButton
          ref={triggerRef}
          label={`More actions for ${agent.name}`}
          selected={menuOpen}
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          onClick={(event) => {
            event.stopPropagation();
            onMenuOpenChange?.(!menuOpen);
          }}
        >
          <MoreVerticalIcon />
        </IconButton>
      </div>

      <div className="am-agent-card__footer">
        <div className="am-agent-card__voice">
          <span className="am-agent-card__voice-label">Voice</span>
          <span className="am-agent-card__voice-value">{agent.configuration.voice}</span>
        </div>

        <div className="am-agent-card__actions">
          {callHint && (callHintPinned || callHintVisible) && <TooltipChip>{callHint}</TooltipChip>}
          <IconButton
            variant="filled"
            size={36}
            radius={10}
            label="Call"
            /* The chip is the tooltip — suppress the duplicate native one. */
            title=""
            onMouseEnter={() => setCallHintVisible(true)}
            onMouseLeave={() => setCallHintVisible(false)}
            onFocus={() => setCallHintVisible(true)}
            onBlur={() => setCallHintVisible(false)}
            onClick={(event) => {
              event.stopPropagation();
              onCall?.(agent);
            }}
          >
            <PhoneIcon size={16} />
          </IconButton>
        </div>
      </div>

      {menuOpen && (
        <Menu
          ref={menuRef}
          items={menuItems}
          label={`${agent.name} actions`}
          className="am-agent-card__menu"
          style={{ position: 'absolute', top: 56, right: 16 }}
        />
      )}
    </article>
  );
}
