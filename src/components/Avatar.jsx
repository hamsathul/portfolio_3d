import { poses } from '../poses.js';

// A place the travelling avatar can land. Until he arrives, or if he can't, it holds a still picture.
export function Avatar({ pose, alt = '' }) {
  const { aspect } = poses[pose];
  return (
    <div className={`avatar avatar-${pose}`} data-pose={pose} style={{ aspectRatio: aspect }}>
      <img src={`/poses/${pose}.webp`} width={Math.round(700 * aspect)} height="700" alt={alt} loading="lazy" />
    </div>
  );
}
