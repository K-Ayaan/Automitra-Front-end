import { useState } from 'react';
import { ArrowUpRight, FileText } from 'lucide-react';
import { PlusIcon } from '@/components/Icon';
import { SegmentedControl } from '@/components/SegmentedControl';
import { cx } from '@/utils/cx';
import { CreateAgentLayout } from './CreateAgentLayout';
import { INDUSTRIES, TEMPLATES, type AgentTemplate, type TemplateChannel } from './templates.data';
import styles from './TemplatePickerPage.module.css';

const CHANNELS: Array<{ value: TemplateChannel; label: string }> = [
  { value: 'outbound', label: 'Outbound' },
  { value: 'inbound', label: 'Inbound' },
  { value: 'webcall', label: 'Webcall' },
];

export interface TemplatePickerPageProps {
  onBack?: () => void;
  /** Picking a template moves the flow on to the config screen. */
  onSelect: (template: AgentTemplate) => void;
  /** "Blank template" — skip straight to an empty config. */
  onBlank: () => void;
  onPreview?: (template: AgentTemplate) => void;
  onViewDetails?: (template: AgentTemplate) => void;
}

/** Step 1 of 2 — industry rail, channel filter, and the template grid. */
export function TemplatePickerPage({
  onBack,
  onSelect,
  onBlank,
  onPreview,
  onViewDetails,
}: TemplatePickerPageProps) {
  const [industryId, setIndustryId] = useState('financial');
  const [channel, setChannel] = useState<TemplateChannel>('outbound');

  const visible = TEMPLATES.filter(
    (template) => template.industryId === industryId && template.channel === channel,
  );

  return (
    <CreateAgentLayout
      onBack={onBack}
      step="Step 1 of 2 — Choose a template"
      rail={
        <nav className={styles.rail} aria-label="Template categories">
          <button type="button" className={styles.blank} onClick={onBlank}>
            <PlusIcon size={15} />
            Blank template
          </button>

          <div className={styles.divider} />

          <div className={styles.railHeading}>Select industry templates</div>
          {INDUSTRIES.map((industry) => (
            <button
              key={industry.id}
              type="button"
              aria-pressed={industry.id === industryId}
              className={cx(
                styles.industry,
                industry.id === industryId && styles.industryActive,
              )}
              onClick={() => setIndustryId(industry.id)}
            >
              <span className={styles.industryIcon}>{industry.icon}</span>
              {industry.label}
            </button>
          ))}
        </nav>
      }
    >
      <div className={styles.content}>
        <SegmentedControl
          options={CHANNELS}
          value={channel}
          onChange={setChannel}
          aria-label="Call direction"
        />

        <div className={styles.sectionLabel}>Choose from templates</div>

        {visible.length === 0 ? (
          <div className={styles.empty}>
            No {channel} templates for this industry yet. Try another filter or start blank.
          </div>
        ) : (
          <div className={styles.grid}>
            {visible.map((template) => (
              <div
                key={template.id}
                role="button"
                tabIndex={0}
                className={styles.card}
                onClick={() => onSelect(template)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onSelect(template);
                  }
                }}
              >
                <div className={styles.cardIcon}>{template.icon}</div>
                <div className={styles.cardTitle}>{template.title}</div>
                <div className={styles.cardDescription}>{template.description}</div>
                <div className={styles.cardActions}>
                  <button
                    type="button"
                    className={styles.cardAction}
                    title="Preview"
                    aria-label={`Preview ${template.title}`}
                    onClick={(event) => {
                      event.stopPropagation();
                      onPreview?.(template);
                    }}
                  >
                    <ArrowUpRight size={15} strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    className={styles.cardAction}
                    title="View details"
                    aria-label={`View details for ${template.title}`}
                    onClick={(event) => {
                      event.stopPropagation();
                      onViewDetails?.(template);
                    }}
                  >
                    <FileText size={15} strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </CreateAgentLayout>
  );
}
