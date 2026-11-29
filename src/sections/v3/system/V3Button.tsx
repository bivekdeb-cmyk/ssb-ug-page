import type { MouseEventHandler, ReactNode } from 'react';

export type V3ButtonVariant = 'primary' | 'secondary' | 'link' | 'ghost';

export type V3ButtonProps = {
  /** With href it renders an <a>; without, a <button>. */
  href?: string;
  /** primary: off-white pill · secondary: hairline pill · link: underlined text. (`ghost` = secondary.) */
  variant?: V3ButtonVariant;
  /** Open in a new tab (adds rel). */
  external?: boolean;
  type?: 'button' | 'submit';
  onClick?: MouseEventHandler<HTMLElement>;
  'aria-label'?: string;
  className?: string;
  children: ReactNode;
  /** @deprecated ignored (one size: 44px) */
  size?: 'md' | 'sm';
  /** @deprecated ignored (no magnetic pull) */
  magnetic?: boolean;
  /** @deprecated ignored (no arrows) */
  arrow?: boolean | 'right' | 'down' | 'up-right';
  /** @deprecated ignored (no custom cursor) */
  cursor?: string;
};

const ICON = {
  right: 'M3 8h10M9 4l4 4-4 4',
  down: 'M8 3v10M4 9l4 4 4-4',
  'up-right': 'M4.5 11.5l7-7M5.5 4.5h6v6',
} as const;

/** A 16px stroke arrow (the carousel's arrows use it). */
export function V3ArrowIcon({ dir = 'right' }: { dir?: keyof typeof ICON }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d={ICON[dir]} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** The button's classes, for an element that must look like one. */
export const v3ButtonClass = (variant: V3ButtonVariant = 'primary', _size?: 'md' | 'sm', extra?: string) =>
  ['v3-btn', `v3-btn--${variant === 'ghost' ? 'secondary' : variant}`, extra].filter(Boolean).join(' ');

/** @deprecated The label alone (no arrow slot any more). */
export function V3ButtonInner({ children }: { children: ReactNode; arrow?: unknown }) {
  return <>{children}</>;
}

/**
 * Pill button, 44px tall, 15px label. primary: off-white, dark text. secondary: hairline pill.
 * link: underlined text. Hover: a 150ms colour change, nothing else. Server-safe.
 */
export function V3Button({
  href,
  variant = 'primary',
  external,
  type = 'button',
  onClick,
  className,
  children,
  size: _size,
  magnetic: _magnetic,
  arrow: _arrow,
  cursor: _cursor,
  ...rest
}: V3ButtonProps) {
  const cls = v3ButtonClass(variant, undefined, className);
  if (href) {
    return (
      <a
        href={href}
        className={cls}
        onClick={onClick}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <button type={type} className={cls} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}
