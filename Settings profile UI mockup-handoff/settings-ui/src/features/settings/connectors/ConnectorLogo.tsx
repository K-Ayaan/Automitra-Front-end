import { PlugIcon } from '@/components/ui';
import { cx } from '@/lib/cx';
import type { ConnectorLogo as ConnectorLogoShape } from './types';
import styles from './ConnectorsPage.module.css';

export interface ConnectorLogoProps {
  logo: ConnectorLogoShape;
  /** Icon size in px for the fallback plug mark. */
  iconSize?: number;
  className?: string;
}

/**
 * Wordmark tile. A connector without initials — the custom webhook — falls back
 * to the plug icon rather than inventing a letterform.
 */
export function ConnectorLogo({ logo, iconSize = 44, className }: ConnectorLogoProps) {
  if (!logo.initials) {
    return <PlugIcon size={iconSize} className={className} />;
  }

  return (
    <span
      className={cx(styles.logo, className)}
      style={{
        background: logo.background,
        color: logo.color,
        fontSize: logo.fontSize,
      }}
      aria-hidden="true"
    >
      {logo.initials}
    </span>
  );
}
