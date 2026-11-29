import { img, V3_ID } from './types';

/**
 * 9 Innovation Lab. Sources: V1 `InnovationLabSection` (content/deck.ts over content/innovation-lab.ts: the
 * title, the line and the band's five figures); the copy deck's Section 6 ("Same as SSB PGP (Add
 * neosapiens screenshot from Shark tank too)"). The lab's own photo leads; the NeoSapiens Shark Tank
 * frame (a 561px YouTube still) sits beside it, smaller.
 */
export const v3Lab = {
  id: V3_ID.lab,
  eyebrow: 'Scaler Innovation Lab',
  title: 'Join the heart of the startup ecosystem',
  lead: 'Network with founders, land internships, and work on real startup projects, 10 steps from your classroom',
  figures: [
    { value: '10+', label: 'Startups incubated' },
    { value: '₹10Cr+', label: 'Revenue in live businesses' },
    { value: '$1B+', label: 'Combined valuations' },
    { value: '$2M+', label: 'Funding raised' },
    { value: '100+', label: 'Team members' },
  ],
  sharkTank: img(
    '/ug/sst/neosapiens.webp',
    'NeoSapiens, a Scaler Innovation Lab startup, pitching on Shark Tank India',
    561,
    316,
  ),
  photo: img(
    '/media/lab-build-1890.webp',
    'Five students building a drone together at a workbench in the lab',
    1890,
    1138,
    '55% 50%',
  ),
} as const;
