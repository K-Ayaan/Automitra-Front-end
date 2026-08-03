import { Icon } from './Icon';

export type Channel = 'call' | 'whatsapp' | 'facebook' | 'hubspot';

export const CHANNEL_BRAND_COLOR: Record<Exclude<Channel, 'call'>, string> = {
  whatsapp: '#25D366',
  facebook: '#1877F2',
  hubspot: '#FF7A59',
};

export interface ChannelIconProps {
  channel: Channel;
  size?: number;
  /** Drop the white knockout layer — used where the mark sits on a small control. */
  plain?: boolean;
}

/**
 * Channel/source marks. These are the only icons in the system allowed to carry
 * colour: they are third-party brand marks, not UI accents.
 */
export function ChannelIcon({ channel, size = 14, plain = false }: ChannelIconProps) {
  if (channel === 'call') {
    return <Icon name="phone" size={size} color="var(--text-primary)" />;
  }

  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    style: { flexShrink: 0 },
    'aria-hidden': true,
    focusable: 'false',
  } as const;

  if (channel === 'whatsapp') {
    return (
      <svg {...common} fill={CHANNEL_BRAND_COLOR.whatsapp}>
        <path d="M12 2a10 10 0 00-8.6 15L2 22l5.2-1.4A10 10 0 1012 2zm0 18a8 8 0 01-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1112 20z" />
        {!plain && (
          <path
            d="M9 8c.2-.5.5-.5.7-.5h.6c.2 0 .4 0 .6.4.2.5.7 1.6.7 1.7.1.1.1.3 0 .4-.1.2-.2.3-.3.4-.1.1-.3.3-.4.4-.1.1-.3.3-.1.6.2.3.9 1.4 1.9 2.3 1.3 1.2 2.4 1.5 2.7 1.7.3.2.5.1.7-.1.2-.2.8-.9 1-1.2.2-.3.4-.2.7-.1.3.1 1.7.8 2 1 .3.1.5.2.6.3.1.2.1.9-.2 1.7-.3.8-1.7 1.6-2.4 1.6-.6.1-1.4.1-2.3-.1-.5-.2-1.2-.4-2.1-.8-3.7-1.6-6.1-5.3-6.3-5.6-.2-.3-1.5-2-1.5-3.8 0-1.8 1-2.7 1.3-3z"
            fill="#fff"
          />
        )}
      </svg>
    );
  }

  if (channel === 'facebook') {
    return (
      <svg {...common} fill={CHANNEL_BRAND_COLOR.facebook}>
        <circle cx="12" cy="12" r="10" />
        {!plain && (
          <path
            d="M13.5 21v-7h2.3l.3-2.7h-2.6V9.5c0-.8.2-1.3 1.3-1.3h1.4V5.8c-.2 0-1-.1-2-.1-2 0-3.3 1.2-3.3 3.4v1.9H8.6v2.7h2.3v7h2.6z"
            fill="#fff"
          />
        )}
      </svg>
    );
  }

  return (
    <svg {...common} fill={CHANNEL_BRAND_COLOR.hubspot}>
      <circle cx="12" cy="12" r="10" />
      {!plain && (
        <>
          <circle cx="8" cy="9" r="1.6" fill="#fff" />
          <circle cx="16" cy="9" r="1.6" fill="#fff" />
          <circle cx="12" cy="16" r="1.6" fill="#fff" />
        </>
      )}
    </svg>
  );
}
