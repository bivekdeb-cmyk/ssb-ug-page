'use client';

import { createContext, useContext, type ReactNode } from 'react';

import { brandMark, type BrandMark } from '@/content/brand-marks';

/**
 * Extra company marks for the faculty cards, keyed as brand-marks.ts (the wordmark file's name). A page
 * wraps its people sections in `ExtraMarksProvider` to give companies without a mark in brand-marks.ts one
 * of their own; without it nothing changes (V1 keeps its wordmark tiles). /v4 uses it for Amazon and KPMG
 * (2026-11-29, the user's ask: every card's logo in the same style).
 */
const ExtraMarks = createContext<Readonly<Record<string, BrandMark>>>({});
/** Whether faculty cards lead with the course they teach (V1) or with the person's name alone (/v4). */
const ShowCourses = createContext(true);

export function ExtraMarksProvider({
  marks,
  courses = true,
  children,
}: {
  marks: Readonly<Record<string, BrandMark>>;
  /** false: the cards show the person's name as their title, no course and no "by" line (/v4, 2026-11-29). */
  courses?: boolean;
  children: ReactNode;
}) {
  return (
    <ExtraMarks.Provider value={marks}>
      <ShowCourses.Provider value={courses}>{children}</ShowCourses.Provider>
    </ExtraMarks.Provider>
  );
}

/** false inside a provider that turns the courses off. */
export function useShowCourses() {
  return useContext(ShowCourses);
}

/** brandMark, with the page's extra marks first. */
export function useBrandMark() {
  const extra = useContext(ExtraMarks);
  return (src: string): BrandMark | null => {
    const key = src
      .split('/')
      .pop()!
      .replace(/\.(svg|png|jpg|webp)$/, '')
      .replace(/-white$/, '');
    return extra[key] ?? brandMark(src);
  };
}
