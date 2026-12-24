// A project image. `sizes` tells the browser how wide it will be drawn.
export function Shot({ shot, sizes = '100vw', eager = false, alt }) {
  return (
    <img
      src={`/shots/${shot.src}.webp`}
      srcSet={`/shots/${shot.src}-sm.webp ${Math.min(640, shot.w)}w, /shots/${shot.src}.webp ${shot.w}w`}
      sizes={sizes}
      width={shot.w}
      height={shot.h}
      alt={alt ?? shot.caption}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
}
