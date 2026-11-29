'use client';

import {
  Children,
  useCallback,
  useEffect,
  useId,
  useRef,
  useSyncExternalStore,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { V3ArrowIcon } from './V3Button';
import { prefersReduced } from './motion';

/* ── a tiny store: each carousel publishes its ends and its step under its id; the controls (in the
   section header, anywhere on the page) subscribe to it. No context, so server sections can place both. */
type CarState = { start: boolean; end: boolean; label: string; go: (dir: 1 | -1) => void };
const states = new Map<string, CarState>();
const subs = new Map<string, Set<() => void>>();
const publish = (id: string, s: CarState | null) => {
  if (s) states.set(id, s);
  else states.delete(id);
  subs.get(id)?.forEach((f) => f());
};
const subscribe = (id: string) => (f: () => void) => {
  if (!subs.has(id)) subs.set(id, new Set());
  subs.get(id)!.add(f);
  return () => {
    subs.get(id)?.delete(f);
  };
};

export type V3CarouselProps = {
  /** Accessible name (also the arrows': "Previous: <label>"). */
  label: string;
  /** Pair it with `<V3CarouselControls for={id} />` in the header. Required for arrows. */
  id?: string;
  /** One V3Card per child. */
  children: ReactNode;
  /**
   * default: ~3.2 cards on desktop, 2.2 tablet, 1.15 phone · people: ~4.2 / 3.2 / 1.15 · wide: ~2.6 /
   * 1.8 / 1.15 (larger media, for a photo-led row whose cards carry several lines of text, or 16:9 stills)
   */
  variant?: 'default' | 'people' | 'wide';
  className?: string;
  /** @deprecated use `variant` (kept for old sections) */
  perView?: number;
  /** @deprecated */
  perViewPhone?: number;
  /** @deprecated ignored: there is one layout, a row */
  layout?: 'row' | 'split';
  /** @deprecated each aside renders under its card */
  asides?: ReactNode[];
  /** @deprecated ignored (no counter, no caption) */
  caption?: ReactNode;
  /** @deprecated ignored (no custom cursor) */
  cursor?: string;
  /** @deprecated ignored (the section's V3Reveal is the entrance) */
  entrance?: boolean;
};

const PER = { default: [3.2, 2.2, 1.15], people: [4.2, 3.2, 1.15], wide: [2.6, 1.8, 1.15] } as const;

/**
 * A single row of cards. Native horizontal scroll with scroll-snap (start), hidden scrollbar; a mouse
 * drags; arrow keys step a card when the row has focus. The row starts on the container's left edge and
 * runs off the window's right edge. The two arrows live in the section header (V3CarouselControls).
 * Reduced motion: instant steps.
 */
export function V3Carousel({
  label,
  id,
  children,
  variant = 'default',
  className,
  perView,
  perViewPhone,
  asides,
}: V3CarouselProps) {
  const auto = useId();
  const key = id ?? auto;
  const trackRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const items = Children.toArray(children);

  const step = useCallback(() => {
    const a = listRef.current?.children[0] as HTMLElement | undefined;
    const b = listRef.current?.children[1] as HTMLElement | undefined;
    if (!a) return 0;
    return b ? b.offsetLeft - a.offsetLeft : a.offsetWidth;
  }, []);

  const go = useCallback(
    (dir: 1 | -1) =>
      trackRef.current?.scrollBy({ left: dir * step(), behavior: prefersReduced() ? 'auto' : 'smooth' }),
    [step],
  );

  // publish the ends (and the step) for the controls
  useEffect(() => {
    const t = trackRef.current;
    if (!t) return;
    let raf = 0;
    let last = '';
    const sync = () => {
      raf = 0;
      const max = t.scrollWidth - t.clientWidth;
      const start = t.scrollLeft <= 2;
      const end = t.scrollLeft >= max - 2;
      const sig = `${start}${end}`;
      if (sig === last) return;
      last = sig;
      publish(key, { start, end, label, go });
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(sync);
    };
    sync();
    t.addEventListener('scroll', on, { passive: true });
    const ro = new ResizeObserver(on);
    ro.observe(t);
    return () => {
      t.removeEventListener('scroll', on);
      ro.disconnect();
      if (raf) cancelAnimationFrame(raf);
      publish(key, null);
    };
  }, [key, label, go]);

  // mouse drag (touch and trackpads scroll natively); lands on a card
  useEffect(() => {
    const t = trackRef.current;
    if (!t) return;
    let down = false;
    let moved = false;
    let x0 = 0;
    let s0 = 0;
    let settle = 0;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      down = true;
      moved = false;
      x0 = e.clientX;
      s0 = t.scrollLeft;
      window.clearTimeout(settle);
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - x0;
      if (!moved && Math.abs(dx) > 5) {
        moved = true;
        t.setPointerCapture(e.pointerId);
        t.setAttribute('data-dragging', '');
      }
      if (moved) t.scrollLeft = s0 - dx;
    };
    const onUp = (e: PointerEvent) => {
      if (!down) return;
      down = false;
      if (!moved) return;
      if (t.hasPointerCapture(e.pointerId)) t.releasePointerCapture(e.pointerId);
      const st = step() || 1;
      const max = t.scrollWidth - t.clientWidth;
      const dir = Math.sign(s0 - t.scrollLeft) * -1;
      const raw = t.scrollLeft / st;
      const idx = dir > 0 ? Math.ceil(raw - 0.15) : Math.floor(raw + 0.15);
      t.scrollTo({
        left: Math.min(max, Math.max(0, idx * st)),
        behavior: prefersReduced() ? 'auto' : 'smooth',
      });
      settle = window.setTimeout(() => t.removeAttribute('data-dragging'), 450);
    };
    const onClick = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    };
    const noDrag = (e: DragEvent) => e.preventDefault();
    t.addEventListener('pointerdown', onDown);
    t.addEventListener('pointermove', onMove);
    t.addEventListener('pointerup', onUp);
    t.addEventListener('pointercancel', onUp);
    t.addEventListener('click', onClick, true);
    t.addEventListener('dragstart', noDrag);
    return () => {
      t.removeEventListener('pointerdown', onDown);
      t.removeEventListener('pointermove', onMove);
      t.removeEventListener('pointerup', onUp);
      t.removeEventListener('pointercancel', onUp);
      t.removeEventListener('click', onClick, true);
      t.removeEventListener('dragstart', noDrag);
      window.clearTimeout(settle);
    };
  }, [step]);

  const onKey = (e: KeyboardEvent) => {
    if (e.target !== trackRef.current) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      go(e.key === 'ArrowRight' ? 1 : -1);
    }
  };

  const [lg, md, sm] = PER[variant];
  const style = {
    '--v3-car-per': perView ?? lg,
    '--v3-car-per-md': perView ? Math.min(perView, md) : md,
    '--v3-car-per-sm': perViewPhone ?? sm,
  } as CSSProperties;

  return (
    <div className={['v3-car', className].filter(Boolean).join(' ')} data-variant={variant} style={style}>
      <div
        ref={trackRef}
        id={id}
        className="v3-car-track"
        role="group"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        onKeyDown={onKey}
      >
        <ul ref={listRef} className="v3-car-list">
          {items.map((child, i) => (
            <li key={i} className="v3-car-item" aria-label={`${i + 1} of ${items.length}`}>
              {child}
              {asides?.[i] ? <div className="v3-car-aside">{asides[i]}</div> : null}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export type V3CarouselControlsProps = {
  /** The V3Carousel's `id`. */
  for: string;
  className?: string;
};

/**
 * The carousel's two small circular arrows (40px, hairline, disabled at the ends). Put it in the
 * section header's `controls` slot. Hidden while the row doesn't overflow; hidden on phones (swipe).
 */
export function V3CarouselControls({ for: target, className }: V3CarouselControlsProps) {
  const sub = useCallback((f: () => void) => subscribe(target)(f), [target]);
  const s = useSyncExternalStore(
    sub,
    () => states.get(target),
    () => undefined,
  );
  const idle = !s || (s.start && s.end);
  const label = s?.label ?? 'the row';
  return (
    <div className={['v3-car-ctl', className].filter(Boolean).join(' ')} data-idle={idle ? '' : undefined}>
      <button
        type="button"
        className="v3-car-btn"
        data-dir="prev"
        aria-label={`Previous: ${label}`}
        aria-controls={target}
        disabled={!s || s.start}
        onClick={() => s?.go(-1)}
      >
        <V3ArrowIcon />
      </button>
      <button
        type="button"
        className="v3-car-btn"
        aria-label={`Next: ${label}`}
        aria-controls={target}
        disabled={!s || s.end}
        onClick={() => s?.go(1)}
      >
        <V3ArrowIcon />
      </button>
    </div>
  );
}
