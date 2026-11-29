import { img, V3_ID } from './types';

/**
 * 11 Super mentor sessions. Sources: V1 `SuperMentorsSection` (content/community.ts `superMentors`: the
 * name and role; the thumbnails from SST's "Access to industry leaders"; the videos on YouTube); the copy
 * deck's Section 8 ("Super Mentor sessions & Events at Scaler: borrow from SST & SSB"). The thumbnails
 * are YouTube stills.
 *
 * Each speaker's company is its logo (`logo`) and the card's line is the role without the company's
 * written name (`line`, the PDF's role less the name the logo now carries); `role`, the full line, stays
 * the player's caption. PhonePe is the knocked-out copy in `logos/mono/` (the original's glyph turns
 * into a white disc in the monochrome treatment).
 */
export const v3SuperMentors = {
  id: V3_ID.superMentors,
  eyebrow: 'Super mentor sessions',
  title: 'Super mentor sessions & events at Scaler',
  rowLabel: 'Super mentor sessions',
  sessions: [
    {
      name: 'Rajan Anandan',
      role: 'Ex-MD SEA, Google',
      line: 'Ex-MD SEA',
      logo: { name: 'Google', src: '/logos/google.svg', width: 269.59, height: 81.59 },
      youtubeId: 'M7H1SHc1f2Q',
      thumb: img('/sessions/rajan-anandan.webp', 'Rajan Anandan’s session at Scaler', 1280, 720),
    },
    {
      name: 'Jacob Singh',
      role: 'Ex-CTO, Blinkit, India’s largest Q-commerce company',
      line: 'Ex-CTO, India’s largest Q-commerce company',
      logo: { name: 'Blinkit', src: '/logos/blinkit.svg', width: 2952.5, height: 821.89 },
      youtubeId: 'QMjFvjBwuE4',
      thumb: img('/sessions/jacob-singh.webp', 'Jacob Singh’s session at Scaler', 1280, 720),
    },
    {
      name: 'Rahul Chari',
      role: 'Co-founder, PhonePe, India’s largest UPI app',
      line: 'Co-founder, India’s largest UPI app',
      logo: { name: 'PhonePe', src: '/logos/mono/phonepe.svg', width: 221.873, height: 61.623 },
      youtubeId: 'fN43OAasN5w',
      thumb: img('/sessions/rahul-chari.webp', 'Rahul Chari’s session at Scaler', 1280, 720),
    },
    {
      name: 'Yash Kumar',
      role: 'Lead Engineer, OpenAI (ChatGPT Agents)',
      line: 'Lead Engineer, ChatGPT Agents',
      logo: { name: 'OpenAI', src: '/logos/openai.svg', width: 269.66, height: 72.52 },
      youtubeId: '5R95YlIdeBg',
      thumb: img('/sessions/yash-kumar.webp', 'Yash Kumar’s session at Scaler', 1280, 720),
    },
  ],
} as const;
