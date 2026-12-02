import type { Metadata } from 'next';
import UgV4Page from '../v4/page';
// after /v4's own stylesheets (imported by its page), so the design system's dark tokens win
import './v5-literals.css';
import './v5.css';

export const metadata: Metadata = { title: 'UG Programme · Scaler School of Business (V5, SSB dark)' };

/** /v5: /v4's page as it is, re-coloured by ./v5.css (see ./layout.tsx). Content changes go in /v4. */
export default function UgV5Page() {
  return <UgV4Page />;
}
