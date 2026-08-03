import { useState } from 'react';
import { AudioWaveform, Globe, Pause, Play, Search } from 'lucide-react';
import { Card } from '@/components/Card';
import { SelectField, TextInput } from '@/components/Field';
import { cx } from '@/utils/cx';
import type { DraftController } from '../draft';
import { PanelHeading } from './PanelHeading';
import styles from './VoiceTab.module.css';

interface VoiceOption {
  id: string;
  name: string;
  meta: string;
}

/** Sample library from the design. */
export const VOICES: VoiceOption[] = [
  { id: 'brooke', name: 'Brooke', meta: 'Warm, conversational — female' },
  { id: 'scarlett', name: 'Scarlett', meta: 'Expressive, energetic — female' },
  { id: 'fernando', name: 'Fernando', meta: 'Calm, measured — male, light accent' },
  { id: 'jenna', name: 'Jenna', meta: 'Bright, upbeat — female' },
  { id: 'jacqueline', name: 'Jacqueline', meta: 'Formal, precise — female' },
  { id: 'danielle', name: 'Danielle', meta: 'Low, steady — female' },
];

const LANGUAGES = ['English (US)', 'English (UK)', 'Spanish (US)', 'Hindi'];

export function VoiceTab({ draft, update }: DraftController) {
  const [query, setQuery] = useState('');
  const [playingId, setPlayingId] = useState<string | null>(null);

  const visible = VOICES.filter(
    (voice) =>
      voice.name.toLowerCase().includes(query.toLowerCase()) ||
      voice.meta.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <Card padding={24}>
      <PanelHeading title="Voice" description="Choose how your agent sounds." />

      <div className={styles.filters}>
        <SelectField
          className={styles.language}
          label="Language"
          value={draft.language}
          icon={<Globe size={16} strokeWidth={1.5} />}
          onClick={() =>
            update({
              language: LANGUAGES[(LANGUAGES.indexOf(draft.language) + 1) % LANGUAGES.length],
            })
          }
        />
        <div className={styles.search}>
          <TextInput
            label="Search"
            placeholder="Search voices..."
            startAdornment={<Search size={16} strokeWidth={1.5} />}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      </div>

      <div className={styles.list} role="radiogroup" aria-label="Voices">
        {visible.map((voice) => {
          const selected = draft.voice === voice.name;
          const playing = playingId === voice.id;
          return (
            <div
              key={voice.id}
              role="radio"
              aria-checked={selected}
              tabIndex={0}
              className={cx(styles.voice, selected && styles.selected)}
              onClick={() => update({ voice: voice.name })}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  update({ voice: voice.name });
                }
              }}
            >
              <span
                role="button"
                tabIndex={0}
                aria-label={playing ? `Pause ${voice.name}` : `Play ${voice.name}`}
                className={cx(styles.play, playing && styles.playing)}
                onClick={(event) => {
                  event.stopPropagation();
                  setPlayingId(playing ? null : voice.id);
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    event.stopPropagation();
                    setPlayingId(playing ? null : voice.id);
                  }
                }}
              >
                {playing ? (
                  <Pause size={14} strokeWidth={1.5} />
                ) : (
                  <Play size={14} strokeWidth={1.5} />
                )}
              </span>

              <span className={styles.info}>
                <span className={styles.nameRow}>
                  <span className={styles.name}>{voice.name}</span>
                  {playing ? (
                    <span className={styles.wave} aria-hidden="true">
                      <span />
                      <span />
                      <span />
                      <span />
                    </span>
                  ) : null}
                </span>
                <span className={styles.meta} style={{ display: 'block' }}>
                  {playing ? 'Playing...' : voice.meta}
                </span>
              </span>

              <span className={styles.waveIcon}>
                <AudioWaveform size={17} strokeWidth={1.5} />
              </span>
              <span className={cx(styles.radio, selected && styles.radioOn)}>
                {selected ? <span className={styles.radioDot} /> : null}
              </span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
