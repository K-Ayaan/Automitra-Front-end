import { Fragment, useMemo, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Rule, Section } from '@/components/Section';
import type { DraftController } from '../draft';
import { PanelHeading } from './PanelHeading';
import panel from './panel.module.css';
import styles from './PromptsTab.module.css';

/** Turns `{{var_name}}` into the design's inline `{} Var Name` chip. */
function renderWithVariables(text: string) {
  return text.split(/(\{\{[a-z0-9_]+\}\})/gi).map((part, index) => {
    const match = /^\{\{([a-z0-9_]+)\}\}$/i.exec(part);
    if (!match) return <Fragment key={index}>{part}</Fragment>;
    const label = match[1]
      .split('_')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
    return (
      <span key={index} className={styles.chip}>
        <span className={styles.chipBrace}>{'{}'}</span>
        <span className={styles.chipName}>{label}</span>
      </span>
    );
  });
}

function estimateTokens(text: string) {
  return Math.round(text.length / 4.3);
}

export function PromptsTab({ draft, update }: DraftController) {
  const [editing, setEditing] = useState<'first' | 'system' | null>(null);

  const promptStats = useMemo(
    () => `${draft.systemPrompt.length} characters · ~${estimateTokens(draft.systemPrompt)} tokens`,
    [draft.systemPrompt],
  );

  return (
    <Card padding={24}>
      <PanelHeading
        title="Prompts & messages"
        description="Fine-tune exactly what your agent says and how it behaves. Optional — we've already generated a starting point from your context."
      />

      <div className={panel.sectionsFirst}>
        <Section title="First message">
          {editing === 'first' ? (
            <textarea
              autoFocus
              className={styles.editor}
              style={{ minHeight: 80 }}
              value={draft.firstMessage}
              onChange={(event) => update({ firstMessage: event.target.value })}
              onBlur={() => setEditing(null)}
              aria-label="First message"
            />
          ) : (
            <div
              className={styles.rendered}
              style={{ minHeight: 80 }}
              role="textbox"
              tabIndex={0}
              onClick={() => setEditing('first')}
              onFocus={() => setEditing('first')}
            >
              {renderWithVariables(draft.firstMessage)}
            </div>
          )}
          <div className={styles.hint}>Type @ to add variables.</div>
        </Section>
      </div>

      <div style={{ marginTop: 16 }}>
        <Section
          title="System prompt"
          description="Auto-generated from your context. Edit directly for full control over your agent's persona and behavior."
        >
          {editing === 'system' ? (
            <textarea
              autoFocus
              className={styles.editor}
              style={{ minHeight: 180 }}
              value={draft.systemPrompt}
              onChange={(event) => update({ systemPrompt: event.target.value })}
              onBlur={() => setEditing(null)}
              aria-label="System prompt"
            />
          ) : (
            <div
              className={styles.rendered}
              style={{ minHeight: 180 }}
              role="textbox"
              tabIndex={0}
              onClick={() => setEditing('system')}
              onFocus={() => setEditing('system')}
            >
              {renderWithVariables(draft.systemPrompt)}
            </div>
          )}
          <div className={styles.count}>{promptStats}</div>
        </Section>
      </div>
    </Card>
  );
}

/** The 280px companion card — lives in the layout's aside slot. */
export function CustomVariablesCard({ draft, update }: DraftController) {
  const [name, setName] = useState('');

  const add = () => {
    const slug = name.trim().toLowerCase().replace(/\s+/g, '_');
    if (!slug || draft.variables.includes(slug)) return;
    update({ variables: [...draft.variables, slug] });
    setName('');
  };

  return (
    <Card padding={20}>
      <div className={styles.varsHeader}>
        <span className={styles.brace}>{'{}'}</span>
        <span className={styles.varsTitle}>Custom variables</span>
      </div>

      <div className={styles.addRow}>
        <input
          className={styles.addInput}
          placeholder="Enter variable name"
          aria-label="Variable name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') add();
          }}
        />
        <Button size="sm" onClick={add}>
          Add
        </Button>
      </div>

      <Rule style={{ margin: '16px 0 12px' }} />

      <div className={styles.varList}>
        {draft.variables.map((variable) => (
          <div key={variable} className={styles.var}>
            <span className={styles.varName}>{variable}</span>
            <button
              type="button"
              className={styles.iconButton}
              aria-label={`Remove ${variable}`}
              onClick={() =>
                update({ variables: draft.variables.filter((item) => item !== variable) })
              }
            >
              <Trash2 size={14} strokeWidth={1.5} />
            </button>
          </div>
        ))}
      </div>

      <div className={styles.footnote}>
        Reference variables in your prompts by typing @ or clicking a variable below.
      </div>
    </Card>
  );
}
