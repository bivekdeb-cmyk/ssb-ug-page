'use client';

import { Logo } from '@kishanscaler/ssx-ui';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { V3Button } from './V3Button';
import { prefersReduced, useIsoLayoutEffect } from './motion';

export type V3NavLink = { label: string; href: string };

export type V3NavProps = {
  /** The four centred links (desktop). */
  links: V3NavLink[];
  /** The phone menu's list (default: `links`). */
  menuLinks?: V3NavLink[];
  applyHref: string;
  applyLabel?: string;
  /** Where the logo goes. */
  homeHref?: string;
};

function scrollToAnchor(href: string) {
  const t = document.getElementById(href.slice(1));
  if (!t) return false;
  t.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: 'start' });
  history.replaceState(null, '', href);
  if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1');
  t.focus({ preventScroll: true });
  return true;
}
function jump(e: MouseEvent<HTMLElement>, href: string) {
  if (!href.startsWith('#') || !document.getElementById(href.slice(1))) return;
  e.preventDefault();
  scrollToAnchor(href);
}

/**
 * The top bar: logo left, four links centred (from 1056px), "Apply" pill right (+ Menu below 1056px).
 * Clear over the hero; solid green-black with a hairline once scrolled; hides on scroll down, returns on
 * scroll up. The phone menu is a solid modal <dialog> with a plain list (Esc closes, focus returns).
 */
export function V3Nav({ links, menuLinks, applyHref, applyLabel = 'Apply', homeHref = '#top' }: V3NavProps) {
  const barRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDialogElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const items = menuLinks ?? links;

  useIsoLayoutEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    let last = window.scrollY;
    let raf = 0;
    const tick = () => {
      raf = 0;
      const y = window.scrollY;
      bar.toggleAttribute('data-scrolled', y > 8);
      if (Math.abs(y - last) > 4) {
        bar.toggleAttribute('data-hidden', y > last && y > 160 && !bar.contains(document.activeElement));
        last = y;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener('scroll', onScroll, { passive: true });
    const show = () => bar.removeAttribute('data-hidden');
    bar.addEventListener('focusin', show);
    return () => {
      window.removeEventListener('scroll', onScroll);
      bar.removeEventListener('focusin', show);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const d = menuRef.current;
    if (open && d && !d.open) d.showModal();
  }, [open]);

  // close, then scroll to the link's target (the page is inert while the modal is open) or refocus
  const closeMenu = (href?: string) => {
    menuRef.current?.close();
    setOpen(false);
    if (!href || !scrollToAnchor(href)) btnRef.current?.focus();
  };
  const fromMenu = (e: MouseEvent<HTMLElement>, href: string) => {
    if (!href.startsWith('#') || !document.getElementById(href.slice(1))) return;
    e.preventDefault();
    closeMenu(href);
  };

  return (
    <header ref={barRef} className="v3-nav">
      <div className="v3-nav-inner v3-container">
        <a
          href={homeHref}
          className="v3-nav-brand"
          aria-label="Scaler School of Business, home"
          onClick={(e) => jump(e, homeHref)}
        >
          <Logo brand="ssb" tone="mono" size="md" decorative />
        </a>
        <nav className="v3-nav-links" aria-label="Sections">
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="v3-nav-link" onClick={(e) => jump(e, l.href)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="v3-nav-end">
          <V3Button href={applyHref} onClick={(e) => jump(e, applyHref)}>
            {applyLabel}
          </V3Button>
          <button
            ref={btnRef}
            type="button"
            className="v3-nav-menu"
            aria-label="Menu"
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls="v3-menu"
            onClick={() => setOpen(true)}
          >
            <span className="v3-nav-burger" aria-hidden="true" />
          </button>
        </div>
      </div>

      <dialog
        ref={menuRef}
        id="v3-menu"
        className="v3-menu"
        aria-label="Menu"
        onCancel={(e) => {
          e.preventDefault();
          closeMenu();
        }}
      >
        <div className="v3-menu-top v3-container">
          <Logo brand="ssb" tone="mono" size="md" decorative />
          <button type="button" className="v3-menu-close" aria-label="Close menu" onClick={() => closeMenu()}>
            <span className="v3-x" aria-hidden="true" />
          </button>
        </div>
        <nav className="v3-menu-nav v3-container" aria-label="All sections">
          <ul>
            {items.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="v3-menu-link" onClick={(e) => fromMenu(e, l.href)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="v3-menu-foot v3-container">
          <V3Button href={applyHref} onClick={(e) => fromMenu(e, applyHref)}>
            {applyLabel}
          </V3Button>
        </div>
      </dialog>
    </header>
  );
}
