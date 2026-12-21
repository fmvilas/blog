import type { CSSProperties, ReactNode } from 'react';
import { ARCADE_CSS, ASSETS } from '@/lib/unrejectableArcade';

/** Root of an arcade page. Everything in ARCADE_CSS is scoped under its `.ua`. */
export const ArcadePage = ({ style, children }: { style?: CSSProperties; children: ReactNode }) => (
  <div
    className="ua"
    style={{
      position: 'relative',
      background: '#150a2e',
      color: '#fff7eb',
      fontFamily: "'Space Grotesk', system-ui, sans-serif",
      overflowX: 'clip',
      ...style,
    }}
  >
    <style dangerouslySetInnerHTML={{ __html: ARCADE_CSS }} />
    {children}
    <Scanlines />
  </div>
);

/** The moving synthwave grid at the bottom of the hero and the closing section. */
export const GridFloor = ({ height }: { height: number }) => (
  <div
    style={{ position: 'absolute', left: '0', right: '0', bottom: '0', height: `${height}px`, overflow: 'hidden', borderTop: '3px solid #ff4d8d', background: '#2a0f4d' }}
    aria-hidden="true"
  >
    <div className="floor"></div>
    <div style={{ position: 'absolute', inset: '0', background: 'linear-gradient(#61137c, transparent 55%)' }}></div>
  </div>
);

const Scanlines = () => (
  <div
    aria-hidden="true"
    style={{ position: 'absolute', inset: '0', zIndex: '50', pointerEvents: 'none', background: 'repeating-linear-gradient(rgba(14,6,28,0) 0 2px, rgba(14,6,28,.1) 2px 3px)' }}
  ></div>
);

/** The sun with the thumbs up in front of it, beside the hero copy. */
export const SunThumb = ({ pop = false }: { pop?: boolean }) => (
  <div style={{ flex: '1 1 320px', display: 'flex', justifyContent: 'center' }}>
    <div style={{ position: 'relative', width: 'min(100%, 400px)', aspectRatio: '1 / 1' }}>
      <img src={`${ASSETS}/sun.png`} alt="" width={960} height={960} style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }} />
      <img
        className={pop ? 'pop' : undefined}
        src={`${ASSETS}/thumb-up.png`}
        alt="Pixel thumbs up"
        width={644}
        height={644}
        style={{ position: 'absolute', inset: '14%', width: '72%', height: '72%' }}
      />
    </div>
  </div>
);

export const ArcadeFooter = ({ padding }: { padding: string }) => (
  <footer className="sk" style={{ padding, textAlign: 'center', fontSize: '14px', letterSpacing: '.1em', color: '#bcaadb', background: '#0e061c' }}>
    © 2026 · UNREJECTABLE · FRAN MÉNDEZ
  </footer>
);
