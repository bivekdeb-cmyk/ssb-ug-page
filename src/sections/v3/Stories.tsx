import { v3Stories as c } from '@/content/v3';
import { StoryRow } from './stories/StoryRow';
import { V3CarouselControls, V3Section } from './system';
import './stories.css';

/**
 * Student voices: the header, then the five reels on one row (9:16, the clip's first frame; name and
 * line under each). A click plays the reel with sound in the one player.
 */
export function Stories() {
  return (
    <V3Section
      id={c.id}
      eyebrow={c.eyebrow}
      title={c.title}
      controls={<V3CarouselControls for="stories-row" />}
      className="v3-st"
    >
      <StoryRow id="stories-row" label={c.rowLabel} reels={c.reels} />
    </V3Section>
  );
}
