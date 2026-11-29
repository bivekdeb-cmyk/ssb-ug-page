import Image from 'next/image';
import { v3Lab as c } from '@/content/v3/lab';
import { V3Figures, V3Section } from './system';
import './lab.css';

/**
 * Innovation Lab: the header, then one block in two columns on desktop: the lab's photo at the left; at
 * the right, the NeoSapiens Shark Tank still over the lab's five figures (stacked on phones, photos
 * first).
 */
export function Lab() {
  return (
    <V3Section id={c.id} eyebrow={c.eyebrow} title={c.title} lead={c.lead}>
      <div className="v3-lab-grid">
        <div className="v3-lab-photo">
          <Image
            src={c.photo.src}
            alt={c.photo.alt}
            fill
            sizes="(min-width: 1320px) 760px, (min-width: 1056px) 57vw, 100vw"
            style={{ objectPosition: c.photo.position }}
          />
        </div>
        <div className="v3-lab-side">
          <div className="v3-lab-still">
            <Image
              src={c.sharkTank.src}
              alt={c.sharkTank.alt}
              fill
              sizes="(min-width: 1320px) 520px, (min-width: 1056px) 40vw, 100vw"
              style={{ objectPosition: c.sharkTank.position }}
            />
          </div>
          <V3Figures items={c.figures} label="The lab in figures" />
        </div>
      </div>
    </V3Section>
  );
}
