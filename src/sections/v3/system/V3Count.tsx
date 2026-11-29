export type V3CountProps = {
  value: string;
  as?: 'span' | 'p' | 'dd' | 'dt' | 'strong' | 'div';
  className?: string;
  /** @deprecated ignored */
  duration?: number;
  /** @deprecated ignored */
  delay?: number;
};

/** @deprecated No counting numbers: renders the value as written. Use V3Figures. */
export function V3Count({ value, as: Tag = 'span', className }: V3CountProps) {
  return <Tag className={['v3-count', className].filter(Boolean).join(' ')}>{value}</Tag>;
}
