/* The /v3 design system. API and rules: README.md in this folder. */
export { V3Section, V3Head, type V3SectionProps, type V3HeadProps, type V3Tone } from './V3Section';
export { V3Card, V3PlayIcon, type V3CardProps, type V3CardImage, type V3CardLogo } from './V3Card';
export {
  V3Carousel,
  V3CarouselControls,
  type V3CarouselProps,
  type V3CarouselControlsProps,
} from './V3Carousel';
export { V3Figures, type V3FiguresProps, type V3FigureItem } from './V3Figures';
export { V3Logos, type V3LogosProps, type V3LogoItem } from './V3Logos';
export { V3Button, V3ArrowIcon, v3ButtonClass, type V3ButtonProps, type V3ButtonVariant } from './V3Button';
export { V3Reveal, type V3RevealProps } from './V3Reveal';
export { V3VideoDialog, type V3VideoDialogProps } from './V3VideoDialog';
export { V3Nav, type V3NavProps, type V3NavLink } from './V3Nav';
export { V3Boot } from './V3Boot';
export { prefersReduced, useIsoLayoutEffect } from './motion';

/* ── deprecated: kept so old sections compile; remove when unused (README "Deprecated") ── */
export { V3Heading, type V3HeadingProps } from './V3Heading';
export { V3Media, type V3MediaProps } from './V3Media';
export { V3Count, type V3CountProps } from './V3Count';
export { V3Marquee, type V3MarqueeProps } from './V3Marquee';
export { V3ButtonInner } from './V3Button';
export {
  enterOnce,
  onV3Ready,
  isV3Ready,
  finePointer,
  v3Ease,
  v3Dur,
  V3_START,
  V3_MAX_STAGGER,
  V3_MAX_DELAY,
  gsap,
  ScrollTrigger,
  SplitText,
  offsetPx,
} from './motion';
