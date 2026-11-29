import { v3Vision as c } from '@/content/v3/vision';
import { V3Section } from './system';
import { VisionVideo } from './vision/VisionVideo';
import './vision.css';

/** Vision: the header, then the launch film as one 16:9 frame that plays in the page's player. */
export function Vision() {
  return (
    <V3Section id={c.id} eyebrow={c.eyebrow} title={c.title} className="v3-vis">
      <VisionVideo youtubeId={c.video.youtubeId} title={c.video.title} poster={c.video.poster} />
    </V3Section>
  );
}
