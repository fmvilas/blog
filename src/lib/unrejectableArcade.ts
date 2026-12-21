/**
 * The 80s pixel-arcade look of /unrejectable and /unrejectable/thanks, from the
 * Claude Design handoff (Main.dc.html and Thanks.dc.html).
 *
 * ARCADE_CSS is the design's own stylesheet, scoped under `.ua` so its short
 * class names (.btn, .card, .wrap…) can't leak into the rest of the site. The
 * one-off styles stay inline on the elements, as they are in the design, so the
 * phone rules below can override them with !important exactly as the design does.
 */

export const CHECKOUT_URL = 'https://fmvilas.kit.com/products/unrejectable';
export const CALL_URL = 'https://cal.com/fran-mendez/unrejectable';

/** The images live in public/unrejectable/. */
export const ASSETS = '/unrejectable';

/** Press Start 2P and Silkscreen for display text and labels, Space Grotesk for body copy. */
export const FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Silkscreen:wght@400;700&family=Space+Grotesk:wght@400;500;700&display=swap';

export const ARCADE_CSS = `
body { background: #150a2e; }

/* The design was drawn against browser defaults, but index.css loads Tailwind's
   preflight (border-box everywhere, line-height 1.5, plain links, headings in the
   site's heading font, images capped at max-width 100%). Put back the defaults the
   design relies on. The image cap matters: it makes a flex row count a fixed-width
   image as zero wide, so the thank-you page's logo ran into its link on phones. */
.ua, .ua *, .ua *::before, .ua *::after { box-sizing: content-box; }
.ua button { box-sizing: border-box; }
.ua img { max-width: none; }
.ua { line-height: normal; }
.ua h1, .ua h2, .ua h3 { font-family: inherit; font-weight: bold; }
.ua a { color: #40e0e8; text-decoration: underline; }
.ua a:hover { color: #ffd64a; }

.ua img { image-rendering: pixelated; }
.ua .px { font-family: 'Press Start 2P', monospace; }
.ua .sk { font-family: 'Silkscreen', monospace; }
.ua .wrap { max-width: 1280px; margin: 0 auto; padding: 20px 24px; box-sizing: border-box; }
.ua .k { font-family: 'Silkscreen', monospace; font-weight: 700; font-size: 15px; letter-spacing: .12em; text-transform: uppercase; margin: 0 0 20px; }
.ua .h2 { font-family: 'Press Start 2P', monospace; font-size: clamp(20px, 3.1vw, 38px); line-height: 1.45; color: #fff7eb; margin: 0 0 30px; text-shadow: 4px 4px 0 #0e061c; }
.ua .p { font-size: 18px; line-height: 1.7; color: #d9cdf0; margin: 0; }
.ua .grid { display: grid; gap: 20px; }
.ua .card { background: #1d0f3d; border: 3px solid #3b2470; box-shadow: 6px 6px 0 #0e061c; padding: 28px 26px; box-sizing: border-box; transition: transform .12s steps(2), border-color .12s; }
.ua .card:hover { transform: translate(-3px, -3px); border-color: #40e0e8; }
.ua .card h3 { font-size: 19px; line-height: 1.35; color: #fff7eb; margin: 0 0 10px; font-weight: 700; }
.ua .card p { font-size: 16px; line-height: 1.65; color: #bcaadb; margin: 0; }
.ua .btn { display: inline-flex; align-items: center; gap: 14px; min-height: 44px; box-sizing: border-box; font-family: 'Press Start 2P', monospace; text-decoration: none; color: #0e061c; background: #ffd64a; border: 4px solid #fff7eb; box-shadow: 6px 6px 0 #0e061c; cursor: pointer; transition: transform .08s steps(2), box-shadow .08s steps(2); }
.ua .btn:hover { color: #0e061c; background: #ffe27a; transform: translate(-2px, -2px); box-shadow: 8px 8px 0 #0e061c; }
.ua .seat { transition: transform .08s steps(2); }
.ua .seat:hover { transform: translate(-2px, -2px); color: #ffd64a; }
.ua .btn:active { transform: translate(4px, 4px); box-shadow: 2px 2px 0 #0e061c; }
.ua .ghost { background: transparent; color: #40e0e8; border-color: #40e0e8; }
.ua .ghost:hover { background: #40e0e8; color: #0e061c; }
.ua .floor { position: absolute; left: -50%; top: 0; width: 200%; height: 300%; background-image: linear-gradient(#ec288c 2px, transparent 2px), linear-gradient(90deg, #ec288c 2px, transparent 2px); background-size: 64px 64px; transform: perspective(320px) rotateX(72deg); transform-origin: top center; animation: ua-floor 1.4s linear infinite; }
.ua .fl { position: absolute; animation: ua-drift 6s ease-in-out infinite; }
.ua .blink { animation: ua-blink 1.1s steps(2) infinite; }
.ua .pop { animation: ua-pop .5s steps(5) 1; }
.ua .bar { transform-origin: left; transform: scaleX(0); }
@supports (animation-timeline: scroll()) {
  .ua .bar { animation: ua-grow linear both; animation-timeline: scroll(root); }
}
.ua .narrow { display: none; }

/* Not in the design, which used a native <video> as a stand-in: the poster and
   play button shown until the YouTube player is loaded. */
.ua .play { position: absolute; inset: 0; width: 100%; height: 100%; padding: 0; border: 0; background: #000; cursor: pointer; }
.ua .play-icon { position: absolute; left: 50%; top: 50%; display: flex; align-items: center; justify-content: center; width: 72px; height: 72px; margin: -40px 0 0 -40px; background: #ffd64a; border: 4px solid #fff7eb; box-shadow: 6px 6px 0 #0e061c; transition: transform .08s steps(2), box-shadow .08s steps(2); }
.ua .play:hover .play-icon { background: #ffe27a; transform: translate(-2px, -2px); box-shadow: 8px 8px 0 #0e061c; }

@media (max-width: 640px) {
  .ua .wide, .ua .fl { display: none !important; }
  .ua .narrow { display: inline; }
  .ua .wrap { padding: 36px 18px; }
  .ua .hud { padding: 8px 14px !important; flex-wrap: nowrap !important; }
  .ua .hud .btn { font-size: 10px !important; padding: 10px 10px !important; }
  .ua .btn { padding: 14px 14px !important; font-size: 11px !important; line-height: 1.5; }
  .ua .card { padding: 20px 18px; }
  .ua .say { width: 96px !important; height: 96px !important; }
  .ua .h2 { text-shadow: 3px 3px 0 #0e061c; }
}

@keyframes ua-floor { from { background-position: 0 0; } to { background-position: 0 64px; } }
@keyframes ua-drift { 0%, 100% { translate: 0 0; rotate: 0deg; } 50% { translate: 0 -14px; rotate: 6deg; } }
@keyframes ua-blink { 0% { opacity: 1; } 100% { opacity: .25; } }
@keyframes ua-pop { from { transform: scale(.4); } to { transform: scale(1); } }
@keyframes ua-grow { to { transform: scaleX(1); } }

@media (prefers-reduced-motion: reduce) {
  .ua .floor, .ua .fl, .ua .blink, .ua .pop { animation: none; }
}
`;
