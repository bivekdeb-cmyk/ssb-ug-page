'use client';

import { useEffect, useRef, useState } from 'react';
import { prefersReduced } from '../system';

export type CurriculumNavItem = { readonly label: string; readonly anchor: string };

/**
 * The chapter nav: a slim row of five anchor links that sticks under the site nav (a scrollable pill row
 * below 1056px). The lit link is the last chapter whose top has passed a third of the viewport; it is
 * worked out on scroll and resize. While the site nav is hidden (scrolling down) the row slides up into
 * its place (CSS, on `data-stuck`).
 */
export function CurriculumNav({ items }: { items: readonly CurriculumNavItem[] }) {
  const navRef = useRef<HTMLElement>(null);
  const rowRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const nav = navRef.current;
    const wrap = nav?.parentElement;
    if (!nav || !wrap) return;
    const anchors = items.map((i) => i.anchor);
    let raf = 0;
    const tick = () => {
      raf = 0;
      const line = window.innerHeight / 3;
      let a = 0;
      anchors.forEach((id, i) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) a = i;
      });
      setActive(a);
      const stickAt = parseFloat(getComputedStyle(nav).top) || 0;
      nav.toggleAttribute('data-stuck', wrap.getBoundingClientRect().top < stickAt - 1);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [items]);

  // the pill row (phones, tablets): keep the lit pill in view, scrolling the row only, never the page
  useEffect(() => {
    const row = rowRef.current;
    const link = row?.children[active] as HTMLElement | undefined;
    if (!row || !link || row.scrollWidth <= row.clientWidth) return;
    const left = link.offsetLeft - (row.clientWidth - link.offsetWidth) / 2;
    row.scrollTo({ left: Math.max(0, left), behavior: prefersReduced() ? 'auto' : 'smooth' });
  }, [active]);

  return (
    <nav ref={navRef} className="v3-cur-nav" aria-label="Curriculum chapters">
      <ul ref={rowRef} className="v3-cur-nav-row">
        {items.map((it, i) => (
          <li key={it.anchor}>
            <a
              href={`#${it.anchor}`}
              className="v3-cur-nav-link"
              aria-current={i === active ? 'location' : undefined}
            >
              <span>{it.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
