import type { SVGProps } from 'react';

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'width' | 'height'> {
  /** Rendered width and height in px. */
  size?: number;
  /** Design system default is 1.5px; a few marks in the mockup go heavier. */
  strokeWidth?: number;
}

/**
 * Base for every icon in the set. Strokes use `currentColor`, so an icon takes the
 * colour of whatever it sits inside — that is how the mockup's per-context icon
 * colours (#8A8A87 in table cells, #B5B5B1 on stat cards, #171717 on buttons) are
 * reproduced without hardcoding a fill on each glyph.
 */
export function Icon({ size = 16, strokeWidth = 1.5, children, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}
