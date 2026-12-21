import { ArcadeFooter, ArcadePage, GridFloor, SunThumb } from '@/components/UnrejectableArcade';
import { COHORT, PRICE, SEATS_LEFT_LABEL, STARTS_LONG } from '@/lib/deadline';
import { ASSETS, CALL_URL, CHECKOUT_URL } from '@/lib/unrejectableArcade';

/**
 * /unrejectable/thanks, built from design/Thanks.dc.html. The Commune signup
 * form sends people here after they confirm their email.
 */
const UnrejectableThanks = () => (
  // The design's 960px artboard height becomes "at least the viewport", so the footer sits at the bottom.
  <ArcadePage style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
    <header style={{ background: '#0e061c', borderBottom: '3px solid #3b2470' }}>
      <div className="hud" style={{ maxWidth: '1280px', margin: '0 auto', padding: '10px 24px', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px 14px' }}>
        <a className="sk" href="/unrejectable" style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#fff7eb', textDecoration: 'none', fontWeight: '700', fontSize: '16px', letterSpacing: '.06em', minHeight: '44px' }}>
          <img src={`${ASSETS}/thumb-up.png`} alt="" width={644} height={644} style={{ width: '34px', height: '34px' }} />
          UNREJECTABLE
        </a>
        <a href="/unrejectable" style={{ display: 'inline-block', padding: '12px 4px', fontSize: '16px', color: '#40e0e8' }}>Back to the Unrejectable page</a>
      </div>
    </header>
    <section style={{ position: 'relative', flex: '1', overflow: 'hidden', background: 'linear-gradient(#0e061c 0%, #150a2e 30%, #2a0f4d 62%, #61137c 100%)' }}>
      <img className="fl" src={`${ASSETS}/zigzag.png`} alt="" width={240} height={112} style={{ top: '6%', right: '30%', width: '110px' }} />
      <img className="fl" src={`${ASSETS}/squiggle.png`} alt="" width={272} height={112} style={{ bottom: '30%', right: '3%', width: '120px', animationDelay: '-3s' }} />
      <div style={{ position: 'relative', zIndex: '2', maxWidth: '1280px', margin: '0 auto', padding: '64px 24px 220px', boxSizing: 'border-box', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '48px' }}>
        <div style={{ flex: '1 1 520px', minWidth: '0' }}>
          <p className="k" style={{ color: '#ffd64a' }}>Email confirmed</p>
          <h1 className="px" style={{ display: 'inline-block', margin: '0 0 30px', padding: '18px 22px', fontSize: 'clamp(20px, 4.6vw, 54px)', lineHeight: '1.1', color: '#fff7eb', background: '#ec288c', border: '5px solid #fff7eb', boxShadow: '8px 8px 0 #0e061c', transform: 'rotate(-1.5deg)' }}>THANK YOU</h1>
          <p style={{ margin: '0 0 16px', maxWidth: '580px', fontSize: '22px', lineHeight: '1.55', color: '#fff7eb' }}>You're on the list. I'll write to you when seats open for the next Unrejectable cohort.</p>
          <p style={{ margin: '0 0 34px', maxWidth: '580px', fontSize: '18px', lineHeight: '1.6', color: '#d9cdf0' }}>You'll also get The Weekly Shift, my weekly newsletter. Every email has a one-click unsubscribe.</p>
          <p className="sk" style={{ margin: '0 0 16px', fontSize: '15px', letterSpacing: '.1em', color: '#40e0e8' }}>COHORT {COHORT} STARTS {STARTS_LONG.toUpperCase()} · {SEATS_LEFT_LABEL.toUpperCase()}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '18px 22px' }}>
            <a className="btn" href={CHECKOUT_URL} style={{ fontSize: 'clamp(12px, 1.5vw, 16px)', padding: '20px 24px' }}>CLAIM YOUR SEAT · {PRICE} <span aria-hidden="true">&gt;</span></a>
            <a className="btn ghost" href={CALL_URL} style={{ fontSize: 'clamp(12px, 1.5vw, 16px)', padding: '20px 24px' }}>TALK TO FRAN FIRST</a>
          </div>
        </div>
        <SunThumb pop />
      </div>
      <GridFloor height={170} />
    </section>
    <ArcadeFooter padding="22px 24px" />
  </ArcadePage>
);

export default UnrejectableThanks;
