import { v3SuperMentors as c } from '@/content/v3/superMentors';
import { SessionsRow } from './super-mentors/SessionsRow';
import { V3CarouselControls, V3Section } from './system';

/**
 * Super mentor sessions: the header, then the four talks on one row of 16:9 stills (name, role); a
 * click plays the talk in the page's player.
 */
export function SuperMentors() {
  return (
    <V3Section
      id={c.id}
      eyebrow={c.eyebrow}
      title={c.title}
      controls={<V3CarouselControls for="sessions-row" />}
    >
      <SessionsRow id="sessions-row" label={c.rowLabel} sessions={c.sessions} />
    </V3Section>
  );
}
