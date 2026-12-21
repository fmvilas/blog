import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArcadeFooter, ArcadePage, GridFloor, SunThumb } from '@/components/UnrejectableArcade';
import {
  COHORT,
  PRICE,
  SEATS_LEFT,
  SEATS_LEFT_LABEL,
  SEATS_TOTAL,
  STARTS_LONG,
  STARTS_SHORT,
  countdown,
  isClosed,
} from '@/lib/deadline';
import { ASSETS, CALL_URL, CHECKOUT_URL } from '@/lib/unrejectableArcade';

/**
 * /unrejectable, built from design/Main.dc.html in the Claude Design handoff.
 * Copy is the design's, word for word. Cohort facts come from src/lib/deadline.ts.
 */

const SAMPLE_URL = '/unrejectable/free/1/send-it';
const JUAN_VIDEO_ID = 'qMFlyphU7DU';

/** Commune form "Unrejectable website": tags signups "Interested in Unrejectable" and sends the confirmation email. */
const SIGNUP_URL = 'https://usecommune.com/f/tbbswd';

const SEATS = Math.max(0, Math.min(SEATS_TOTAL, SEATS_LEFT));

/** Taken seats first, then one YOU seat that links to checkout, then the open ones. */
const SLOTS = Array.from({ length: SEATS_TOTAL }, (_, i) => {
  const n = i + 1;
  const open = n > SEATS_TOTAL - SEATS;
  const you = n === SEATS_TOTAL - SEATS + 1;
  return {
    id: you ? 'YOU' : `P${n}`,
    state: you ? 'START' : open ? 'OPEN' : 'TAKEN',
    you,
    pip: open ? '#40e0e8' : 'transparent',
    border: you ? '#ffd64a' : open ? '#40e0e8' : '#6b55a0',
    bg: you ? '#3a2a0a' : open ? '#12324a' : '#1d0f3d',
    fg: you ? '#ffd64a' : open ? '#fff7eb' : '#bcaadb',
    person: you ? '#ffd64a' : open ? '#1f4a63' : '#bcaadb',
  };
});

const SEATS_OF_TOTAL = `${SEATS} of ${SEATS_TOTAL} seats left`;
const CTA_HEADING = SEATS === 1 ? 'Claim the last seat.' : `Claim one of the ${SEATS} seats left.`;

const QUESTS = [
  { id: 'job', label: 'A better job', text: 'The job you want comes to you. You aren\u2019t a candidate being tested.' },
  { id: 'users', label: 'Users for what I built', text: 'The thing you built gets used, because the right people already heard about it.' },
  { id: 'ask', label: 'A customer or co-founder', text: 'When you need a customer, an intro or a co-founder, you ask people who know your name instead of strangers.' },
];

/**
 * "20 DAYS LEFT". Empty on the first render: this is a static build, so a count
 * baked in at build time would be stale, and filling it in during render would
 * break hydration. It arrives on mount.
 */
const useCountdownLabel = () => {
  const [label, setLabel] = useState('');

  useEffect(() => {
    const tick = () => setLabel(isClosed() ? 'ENROLLMENT CLOSED' : countdown().toUpperCase());
    tick();
    // Cheap safety net for a tab left open across midnight.
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);

  return label;
};

const PixelPerson = ({ fill }: { fill: string }) => (
  <svg width="44" height="40" viewBox="0 0 12 11" shapeRendering="crispEdges" aria-hidden="true" style={{ display: 'block', margin: '0 auto 8px', fill }}>
    <rect x="4" y="0" width="4" height="1" />
    <rect x="3" y="1" width="6" height="1" />
    <rect x="3" y="2" width="6" height="1" />
    <rect x="3" y="3" width="6" height="1" />
    <rect x="4" y="4" width="4" height="1" />
    <rect x="5" y="5" width="2" height="1" />
    <rect x="2" y="6" width="8" height="1" />
    <rect x="1" y="7" width="10" height="1" />
    <rect x="0" y="8" width="12" height="1" />
    <rect x="0" y="9" width="12" height="1" />
    <rect x="0" y="10" width="12" height="1" />
  </svg>
);

const Quests = () => {
  const [quest, setQuest] = useState('job');
  const current = QUESTS.find((q) => q.id === quest) ?? QUESTS[0];

  return (
    <div style={{ maxWidth: '760px', margin: '0 auto', padding: '26px', boxSizing: 'border-box', background: '#0e061c', border: '4px solid #fff7eb', boxShadow: '8px 8px 0 #965cff', textAlign: 'left' }}>
      <p className="sk" style={{ margin: '0 0 16px', fontSize: '14px', letterSpacing: '.12em', color: '#40e0e8' }}>SELECT YOUR QUEST</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', margin: '0 0 22px' }}>
        {QUESTS.map((q) => {
          const on = q.id === quest;
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => setQuest(q.id)}
              aria-pressed={on}
              className="sk"
              style={{ flex: '1 1 180px', minHeight: '48px', padding: '10px 14px', fontSize: '15px', letterSpacing: '.04em', cursor: 'pointer', border: `3px solid ${on ? '#ffd64a' : '#6b55a0'}`, background: on ? '#ffd64a' : '#1d0f3d', color: on ? '#0e061c' : '#fff7eb' }}
            >
              {on ? '> ' : ''}
              {q.label}
            </button>
          );
        })}
      </div>
      <p aria-live="polite" style={{ margin: '0', minHeight: '3.2em', fontSize: '21px', lineHeight: '1.55', color: '#fff7eb' }}>{current.text}</p>
    </div>
  );
};

/**
 * Poster and play button first. The YouTube player only loads on click, so the
 * page doesn't pull in YouTube until someone wants the video.
 */
const JuanVideo = () => {
  const [playing, setPlaying] = useState(false);
  const title = 'Juan Viotti on what he got from Unrejectable';

  return (
    <div style={{ position: 'relative', aspectRatio: '16 / 9', background: '#000', border: '4px solid #fff7eb', boxShadow: '8px 8px 0 #ec288c' }}>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${JUAN_VIDEO_ID}?autoplay=1&playsinline=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', border: '0' }}
        ></iframe>
      ) : (
        <button type="button" className="play" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`}>
          <img
            src={`${ASSETS}/juan-video-poster.png`}
            alt=""
            width={720}
            height={720}
            loading="lazy"
            style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', objectFit: 'contain', imageRendering: 'auto' }}
          />
          <span className="play-icon" aria-hidden="true">
            <svg width="24" height="44" viewBox="0 0 6 11" shapeRendering="crispEdges" style={{ display: 'block', marginLeft: '6px', fill: '#0e061c' }}>
              <rect x="0" y="0" width="1" height="11" />
              <rect x="1" y="1" width="1" height="9" />
              <rect x="2" y="2" width="1" height="7" />
              <rect x="3" y="3" width="1" height="5" />
              <rect x="4" y="4" width="1" height="3" />
              <rect x="5" y="5" width="1" height="1" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
};

/**
 * Hosted on the site, not on YouTube. preload="none" keeps the browser from
 * fetching any of the video until someone presses play; only the poster loads.
 */
const SamirVideo = () => (
  <div style={{ position: 'relative', aspectRatio: '16 / 9', background: '#000', border: '4px solid #fff7eb', boxShadow: '8px 8px 0 #ec288c' }}>
    <video
      controls
      playsInline
      preload="none"
      poster={`${ASSETS}/samir-amzani-poster.jpg`}
      aria-label="Samir Amzani talks about Unrejectable"
      style={{ position: 'absolute', inset: '0', display: 'block', width: '100%', height: '100%', objectFit: 'contain' }}
    >
      <source src={`${ASSETS}/samir-amzani.mp4`} type="video/mp4" />
    </video>
  </div>
);

/** The pixel portrait, name and role chip under each member's video. */
const MemberCaption = ({ portrait, name, role }: { portrait: string; name: string; role: string }) => (
  <div style={{ marginTop: '18px' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <img src={`${ASSETS}/${portrait}`} alt={`Pixel portrait of ${name}`} width={1008} height={1008} loading="lazy" style={{ flex: '0 0 auto', width: '84px', height: '84px' }} />
      <div>
        <h3 style={{ margin: '0 0 6px', fontSize: '18px', color: '#fff7eb' }}>{name}</h3>
        <p className="sk" style={{ display: 'inline-block', margin: '0', padding: '4px 8px', fontSize: '14px', color: '#0e061c', background: '#40e0e8' }}>{role}</p>
      </div>
    </div>
  </div>
);

type Problem = { message: string; email: string; suggestion?: string; canKeep?: boolean };

/**
 * Posts to the Commune form the same way Commune's hosted form does (JSON, CORS
 * open). Without JavaScript the form still posts to Commune natively. On success
 * Commune has already tagged the signup and sent the confirmation email.
 */
const SignupForm = () => {
  const [joined, setJoined] = useState(false);
  const [sending, setSending] = useState(false);
  const [problem, setProblem] = useState<Problem | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;

    const data = new FormData(event.currentTarget);
    const email = String(data.get('email') ?? '').trim();
    // Sending the same address again after "Did you mean …?" means they meant it.
    const keepAsTyped = Boolean(problem?.canKeep && problem.email === email);

    setSending(true);
    setProblem(null);
    try {
      const response = await fetch(SIGNUP_URL, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        credentials: 'omit',
        body: JSON.stringify({
          name: String(data.get('name') ?? '').trim(),
          email,
          website: String(data.get('website') ?? ''),
          keep_as_typed: keepAsTyped,
        }),
      });
      if (response.ok) {
        setJoined(true);
        return;
      }
      const body: { code?: string; suggestion?: string; error?: string } = await response.json().catch(() => ({}));
      if (body.suggestion) {
        setProblem({ message: 'Did you mean', email, suggestion: body.suggestion, canKeep: body.code === 'email_suggestion' });
      } else {
        setProblem({ message: body.error ?? 'Something went wrong. Try again in a moment.', email });
      }
    } catch {
      setProblem({ message: 'Couldn\u2019t reach Commune. Try again in a moment.', email });
    } finally {
      setSending(false);
    }
  };

  const applySuggestion = (suggestion: string) => {
    if (emailRef.current) emailRef.current.value = suggestion;
    setProblem(null);
    formRef.current?.requestSubmit();
  };

  if (joined) {
    return (
      <p role="status" style={{ margin: '0', fontSize: '17px', lineHeight: '1.55', color: '#fff7eb' }}>
        Check your inbox and click the link to confirm your subscription.
      </p>
    );
  }

  return (
    <form ref={formRef} action={SIGNUP_URL} method="post" onSubmit={submit}>
      <p className="sk" style={{ margin: '0 0 10px', fontSize: '14px', letterSpacing: '.1em', color: '#40e0e8' }}>GET UPDATES BY EMAIL</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
        <input type="text" name="name" required placeholder="Your name" aria-label="Your name" autoComplete="name" style={{ flex: '1 1 150px', minWidth: '0', minHeight: '48px', padding: '0 14px', boxSizing: 'border-box', font: 'inherit', fontSize: '16px', color: '#fff7eb', background: '#0e061c', border: '3px solid #6b55a0' }} />
        <input ref={emailRef} type="email" name="email" required placeholder="you@example.com" aria-label="Your email" autoComplete="email" style={{ flex: '1 1 200px', minWidth: '0', minHeight: '48px', padding: '0 14px', boxSizing: 'border-box', font: 'inherit', fontSize: '16px', color: '#fff7eb', background: '#0e061c', border: '3px solid #6b55a0' }} />
        {/* Honeypot. Commune drops any signup that fills it in. */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" defaultValue="" style={{ position: 'absolute', left: '-10000px', width: '1px', height: '1px', opacity: '0' }} />
        <button type="submit" className="btn ghost" disabled={sending} aria-busy={sending} style={{ fontSize: '11px', padding: '12px 14px', borderWidth: '3px', opacity: sending ? '.6' : undefined }}>KEEP ME POSTED</button>
      </div>
      {problem && (
        <p role="alert" style={{ margin: '12px 0 0', fontSize: '14.5px', lineHeight: '1.5', color: '#ff746e' }}>
          {problem.suggestion ? (
            <>
              {problem.message}{' '}
              <button type="button" onClick={() => applySuggestion(problem.suggestion)} style={{ padding: '0', border: '0', background: 'none', font: 'inherit', color: '#40e0e8', textDecoration: 'underline', cursor: 'pointer' }}>
                {problem.suggestion}
              </button>
              ?
            </>
          ) : (
            problem.message
          )}
        </p>
      )}
      <p style={{ margin: '12px 0 0', fontSize: '14.5px', lineHeight: '1.5', color: '#bcaadb' }}>You join The Weekly Shift, my weekly newsletter, and I'll email you about the next cohorts. Unsubscribe with one click.</p>
    </form>
  );
};

const Unrejectable = () => {
  const countdownLabel = useCountdownLabel();

  return (
    <ArcadePage>
      {/* HUD */}
      <header style={{ position: 'sticky', top: '0', zIndex: '40', background: '#0e061c', borderBottom: '3px solid #3b2470' }}>
        <div className="hud" style={{ maxWidth: '1280px', margin: '0 auto', padding: '10px 24px', boxSizing: 'border-box', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px 14px', fontSize: '16px', fontWeight: '500', color: '#d9cdf0' }}>
          <a className="sk" href="#top" style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#fff7eb', textDecoration: 'none', fontWeight: '700', fontSize: '16px', letterSpacing: '.06em', minHeight: '44px' }}>
            <img src={`${ASSETS}/thumb-up.png`} alt="Unrejectable" width={644} height={644} style={{ width: '34px', height: '34px' }} />
            <span className="wide">UNREJECTABLE</span>
          </a>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px 28px', marginLeft: 'auto' }}>
            <span className="wide">Cohort {COHORT} starts <strong style={{ color: '#ffd64a' }}>{STARTS_SHORT}</strong></span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span className="wide" style={{ display: 'flex', gap: '4px' }} aria-hidden="true">
                {SLOTS.map((s) => (
                  <span key={s.id} style={{ width: '12px', height: '12px', border: '2px solid #40e0e8', background: s.pip }}></span>
                ))}
              </span>
              <strong className="wide" style={{ color: '#40e0e8' }}>{SEATS_OF_TOTAL}</strong>
              <strong className="narrow" style={{ color: '#40e0e8' }}>{SEATS_LEFT_LABEL}</strong>
            </span>
          </div>
          <a className="btn" href={CHECKOUT_URL} style={{ fontSize: '11px', padding: '10px 14px', borderWidth: '3px', boxShadow: '4px 4px 0 #3b2470' }}>CLAIM YOUR SEAT</a>
        </div>
        <div className="bar" style={{ height: '4px', background: '#ec288c' }}></div>
      </header>

      {/* HERO */}
      <section id="top" style={{ position: 'relative', overflow: 'hidden', background: 'linear-gradient(#0e061c 0%, #150a2e 30%, #2a0f4d 62%, #61137c 100%)' }}>
        <img className="fl" src={`${ASSETS}/zigzag.png`} alt="" width={240} height={112} style={{ top: '4%', right: '30%', width: '110px' }} />
        <img className="fl" src={`${ASSETS}/cross.png`} alt="" width={120} height={120} style={{ top: '12%', right: '3%', width: '36px', animationDelay: '-2s' }} />
        <img className="fl" src={`${ASSETS}/squiggle.png`} alt="" width={272} height={112} style={{ bottom: '24%', right: '2%', width: '120px', animationDelay: '-3s' }} />
        <div style={{ position: 'relative', zIndex: '2', padding: '48px 24px 176px' }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '48px' }}>
            <div style={{ flex: '1 1 520px', minWidth: '0' }}>
              <p className="k" style={{ color: '#ffd64a' }}>By Fran Méndez, creator of AsyncAPI</p>
              <h1 className="px" style={{ display: 'inline-block', margin: '0 0 14px', padding: '18px 22px', fontSize: 'clamp(20px, 4.6vw, 54px)', lineHeight: '1.1', color: '#fff7eb', background: '#ec288c', border: '5px solid #fff7eb', boxShadow: '8px 8px 0 #0e061c', transform: 'rotate(-1.5deg)' }}>UNREJECTABLE</h1>
              <p className="sk" style={{ margin: '0 0 30px', fontSize: '16px', letterSpacing: '.14em', color: '#40e0e8' }}>DO GREAT WORK. BE SEEN.</p>
              <p style={{ margin: '0 0 26px', maxWidth: '560px', fontSize: '22px', lineHeight: '1.55', color: '#fff7eb' }}>A nine-session mentorship group for engineers who do great work and stay invisible. Fix that, and the right people come to you.</p>
              <div className="sk" style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', margin: '0 0 32px', fontSize: '14px', letterSpacing: '.06em' }}>
                <span style={{ padding: '7px 12px', border: '2px solid #965cff', color: '#e6dcf5', background: '#1d0f3d' }}>9 SESSIONS</span>
                <span style={{ padding: '7px 12px', border: '2px solid #965cff', color: '#e6dcf5', background: '#1d0f3d' }}>6 PEOPLE</span>
                <span style={{ padding: '7px 12px', border: '2px solid #965cff', color: '#e6dcf5', background: '#1d0f3d' }}>LIVE CALLS WITH ME</span>
                <span style={{ padding: '7px 12px', border: '2px solid #965cff', color: '#e6dcf5', background: '#1d0f3d' }}>NOT A COURSE</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '18px 22px' }}>
                <a className="btn" href={CHECKOUT_URL} style={{ fontSize: 'clamp(12px, 1.5vw, 16px)', padding: '20px 24px' }}>CLAIM YOUR SEAT · {PRICE} <span aria-hidden="true">&gt;</span></a>
                <a className="btn ghost" href={CALL_URL} style={{ fontSize: 'clamp(12px, 1.5vw, 16px)', padding: '20px 24px' }}>TALK TO FRAN FIRST</a>
              </div>
              <p style={{ margin: '22px 0 0', fontSize: '15px', lineHeight: '1.6', color: '#d9cdf0' }}>Cohort {COHORT} starts {STARTS_LONG}. {SEATS_LEFT_LABEL} at {PRICE}. Full refund any time before we start.</p>
            </div>
            <SunThumb />
          </div>
        </div>
        <GridFloor height={140} />
      </section>

      {/* 01 BELIEF */}
      <section style={{ borderTop: '3px solid #3b2470' }}>
        <div className="wrap">
          <p className="k" style={{ color: '#ff746e' }}>Stage 01 // The belief that keeps you invisible</p>
          <p style={{ margin: '0 0 20px' }}><span className="px blink" style={{ display: 'inline-block', padding: '8px 10px', fontSize: '12px', color: '#0e061c', background: '#ff746e', border: '3px solid #fff7eb' }}>BOSS</span></p>
          <h2 className="h2">"The work speaks for itself."</h2>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
            <div className="card"><p className="sk" style={{ margin: '0 0 14px', fontSize: '14px', color: '#ff746e', letterSpacing: '.1em' }}>ATTACK 1</p><h3>Before you build, talking feels like lying</h3><p>Talking about something that doesn't exist yet feels like taking credit you haven't earned. So you wait until it's real, and it never feels real enough.</p></div>
            <div className="card"><p className="sk" style={{ margin: '0 0 14px', fontSize: '14px', color: '#ff746e', letterSpacing: '.1em' }}>ATTACK 2</p><h3>After you ship, repeating it feels like begging</h3><p>You posted once and got three likes, two of them from friends. Saying it a second time would look needy, so you never did.</p></div>
            <div className="card"><p className="sk" style={{ margin: '0 0 14px', fontSize: '14px', color: '#ff746e', letterSpacing: '.1em' }}>ATTACK 3</p><h3>When things are fine, talking feels like showing off</h3><p>So you only speak up when you need something: the job is gone, the launch is failing, the money is running out. That's when asking works worst.</p></div>
          </div>
          <div style={{ marginTop: '44px', display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: '18px 54px' }}>
            <img src={`${ASSETS}/fran-avatar.png`} alt="Pixel avatar of Fran Méndez" className="say" width={1008} height={1008} loading="lazy" style={{ flex: '0 0 auto', width: '170px', height: '170px' }} />
            <div style={{ position: 'relative', flex: '1 1 260px', minWidth: '0', background: '#fff7eb', color: '#0e061c', border: '4px solid #0e061c', boxShadow: '6px 6px 0 #ec288c', padding: '24px 28px' }}>
              <span className="wide" aria-hidden="true" style={{ position: 'absolute', left: '-24px', bottom: '20px', width: '12px', height: '12px', background: '#fff7eb', border: '4px solid #0e061c' }}></span>
              <span className="wide" aria-hidden="true" style={{ position: 'absolute', left: '-44px', bottom: '10px', width: '6px', height: '6px', background: '#fff7eb', border: '4px solid #0e061c' }}></span>
              <p style={{ margin: '0 0 14px', fontSize: 'clamp(18px, 2vw, 22px)', lineHeight: '1.6' }}>The work has never spoken for itself. I believed it would for decades, and I have a graveyard of archived repos to show for it. Most of the people you compare yourself to have less behind them than you do. They told someone.</p>
              <p style={{ margin: '0', fontSize: 'clamp(18px, 2vw, 22px)', lineHeight: '1.6' }}>You were taught that talking about your work is ego and that staying quiet is humility. Saying what you built is telling the truth out loud.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 02 WHAT IT IS */}
      <section style={{ borderTop: '3px solid #3b2470', background: '#1a0c38' }}>
        <div className="wrap">
          <p className="k" style={{ color: '#ffd64a' }}>Stage 02 // Calls, group size and schedule</p>
          <h2 className="h2">Nine sessions, six<br />people, and me.</h2>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
            <div className="card"><p className="sk" style={{ margin: '0 0 14px', fontSize: '14px', color: '#ffd64a', letterSpacing: '.1em' }}>SESSIONS 1-4</p><h3 style={{ fontSize: '26px' }}>Two hours each</h3><p>Four live calls with the whole group, in English. I send video and written material before each one, so the two hours go to your own work.</p></div>
            <div className="card"><p className="sk" style={{ margin: '0 0 14px', fontSize: '14px', color: '#ffd64a', letterSpacing: '.1em' }}>SESSIONS 5-9</p><h3 style={{ fontSize: '26px' }}>One a month, same group</h3><p>Four sessions are too short to see results, so we keep meeting once a month for five more months, to share how it's going and get you unblocked.</p></div>
            <div className="card"><p className="sk" style={{ margin: '0 0 14px', fontSize: '14px', color: '#ffd64a', letterSpacing: '.1em' }}>SIZE</p><h3 style={{ fontSize: '26px' }}>Six people</h3><p>With six, nobody can drop out unnoticed, and we can move a call when the group needs to. Calls are usually on Monday afternoon, CET.</p></div>
          </div>

          {/* world map */}
          <p className="k" style={{ margin: '48px 0 14px', color: '#40e0e8' }}>What you learn in each session</p>
          <p className="p" style={{ maxWidth: '760px', margin: '0 0 24px' }}>Your newsletter is the backbone of the program. A list you own is the best asset you can have, and you can run it on any platform.</p>
          <ol className="grid" style={{ listStyle: 'none', margin: '0 0 20px', padding: '0', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
            <li className="card" style={{ padding: '22px 20px' }}><p style={{ margin: '0 0 16px' }}><span className="px" style={{ display: 'inline-block', padding: '9px 10px', fontSize: '12px', color: '#0e061c', background: '#ec288c', border: '3px solid #fff7eb' }}>SESSION 1</span></p><h3 style={{ fontSize: '20px' }}>Say what you do, clearly</h3><p style={{ color: '#d9cdf0' }}>Most good work stays invisible because nobody can say in one sentence what it is. You write your newsletter's sentence, and your newsletter goes live within 48 hours.</p></li>
            <li className="card" style={{ padding: '22px 20px' }}><p style={{ margin: '0 0 16px' }}><span className="px" style={{ display: 'inline-block', padding: '9px 10px', fontSize: '12px', color: '#0e061c', background: '#b08cff', border: '3px solid #fff7eb' }}>SESSION 2</span></p><h3 style={{ fontSize: '20px' }}>Listen before you write</h3><p style={{ color: '#d9cdf0' }}>You can't write well about a problem you've never heard someone describe. You talk to the people who have it and write down their words.</p></li>
            <li className="card" style={{ padding: '22px 20px' }}><p style={{ margin: '0 0 16px' }}><span className="px" style={{ display: 'inline-block', padding: '9px 10px', fontSize: '12px', color: '#0e061c', background: '#40e0e8', border: '3px solid #fff7eb' }}>SESSION 3</span></p><h3 style={{ fontSize: '20px' }}>Write, in their words</h3><p style={{ color: '#d9cdf0' }}>The words you heard become what you write. You build a content matrix from them and publish your first piece.</p></li>
            <li className="card" style={{ padding: '22px 20px' }}><p style={{ margin: '0 0 16px' }}><span className="px" style={{ display: 'inline-block', padding: '9px 10px', fontSize: '12px', color: '#0e061c', background: '#ffd64a', border: '3px solid #fff7eb' }}>SESSION 4</span></p><h3 style={{ fontSize: '20px' }}>Find a pace you won't drop</h3><p style={{ color: '#d9cdf0' }}>You pick a pace you can keep when everything else goes wrong, and you schedule your posts weeks ahead.</p></li>
            <li className="card" style={{ padding: '22px 20px' }}><p style={{ margin: '0 0 16px' }}><span className="px" style={{ display: 'inline-block', padding: '9px 10px', fontSize: '12px', color: '#0e061c', background: '#ff746e', border: '3px solid #fff7eb' }}>SESSIONS 5-9</span></p><h3 style={{ fontSize: '20px' }}>Keep it going, together</h3><p style={{ color: '#d9cdf0' }}>One group call a month for five months, to share how it's going and get unblocked. The private community stays open to you for life.</p></li>
          </ol>
          <div className="card" style={{ padding: '22px 20px', borderColor: '#ffd64a' }}>
            <p className="sk" style={{ margin: '0 0 14px', fontSize: '14px', letterSpacing: '.1em', color: '#ffd64a' }}>YOUR INVENTORY AFTER THE FIRST FOUR SESSIONS</p>
            <ul className="grid" style={{ listStyle: 'none', margin: '0', padding: '0', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '4px 28px', fontSize: '16px', lineHeight: '1.55', color: '#e6dcf5' }}>
              {[
                'One sentence that says what you do, and who it\'s for.',
                'A newsletter you own, live, with a signup form linked from everything you publish.',
                'Conversations with people who have the problem, and their words written down.',
                'Two pieces published, written from those words.',
                'The places where your people gather, and a habit of showing up there.',
                'A pace you can keep, and posts scheduled weeks ahead.',
              ].map((item) => (
                <li key={item} style={{ display: 'flex', gap: '10px', margin: '0 0 8px' }}>
                  <span aria-hidden="true" style={{ flex: '0 0 auto', width: '8px', height: '8px', marginTop: '9px', background: '#ffd64a' }}></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div style={{ marginTop: '40px' }}><a className="btn ghost" href={SAMPLE_URL} style={{ fontSize: '12px', lineHeight: '1.5', padding: '16px 20px' }}>SEE A SAMPLE OF WHAT WE WORK ON <span aria-hidden="true">&gt;</span></a></div>
        </div>
      </section>

      {/* 03 PROTOCOL */}
      <section style={{ borderTop: '3px solid #3b2470' }}>
        <div className="wrap">
          <p className="k" style={{ color: '#40e0e8' }}>Stage 03 // The method: four habits</p>
          <h2 className="h2">Say it early,<br />say it often.</h2>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
            <div className="card" style={{ padding: '26px 24px' }}><p className="sk" style={{ margin: '0 0 12px', fontSize: '14px', color: '#bcaadb', letterSpacing: '.1em' }}>MOVE 01</p><h3 className="px" style={{ margin: '0 0 16px', fontSize: '20px', color: '#ff4d8d' }}>EARLY</h3><p>Talk about it before it's built. "It isn't ready yet" is an excuse that never expires.</p></div>
            <div className="card" style={{ padding: '26px 24px' }}><p className="sk" style={{ margin: '0 0 12px', fontSize: '14px', color: '#bcaadb', letterSpacing: '.1em' }}>MOVE 02</p><h3 className="px" style={{ margin: '0 0 16px', fontSize: '20px', color: '#b08cff' }}>OFTEN</h3><p>Keep saying it long after the announcement, past the point where you're sure everyone is tired of hearing it. "I already said that" is no reason to go quiet.</p></div>
            <div className="card" style={{ padding: '26px 24px' }}><p className="sk" style={{ margin: '0 0 12px', fontSize: '14px', color: '#bcaadb', letterSpacing: '.1em' }}>MOVE 03</p><h3 className="px" style={{ margin: '0 0 16px', fontSize: '20px', color: '#40e0e8' }}>ELSEWHERE</h3><p>Show up where the problem is already discussed, as well as on your own channels. Someone else has already gathered the people.</p></div>
            <div className="card" style={{ padding: '26px 24px' }}><p className="sk" style={{ margin: '0 0 12px', fontSize: '14px', color: '#bcaadb', letterSpacing: '.1em' }}>MOVE 04</p><h3 className="px" style={{ margin: '0 0 16px', fontSize: '20px', color: '#ffd64a' }}>OPEN</h3><p>Give people a way in, with a real person behind it. The hollow accounts you can't stand have doors and nothing behind them. You have the building and no door, which is the easier problem to fix.</p></div>
          </div>
          <p className="p" style={{ maxWidth: '680px', margin: '40px auto 0', textAlign: 'center', fontSize: '19px' }}>You practise all four on your own work: the side project you never mentioned, the hard problem you solve at your job, whatever you're figuring out right now. You do it in public, starting in session one.</p>
        </div>
      </section>

      {/* 04 OUTCOME */}
      <section style={{ borderTop: '3px solid #3b2470', background: '#1a0c38' }}>
        <div className="wrap" style={{ textAlign: 'center' }}>
          <p className="k" style={{ color: '#ffd64a' }}>Stage 04 // What being known gets you</p>
          <h2 className="h2" style={{ marginBottom: '28px' }}>People have<br />heard of you.</h2>
          <p className="p" style={{ margin: '0 auto 40px', maxWidth: '600px' }}>The job, the users and the customers follow from that.</p>
          <Quests />
          <div style={{ maxWidth: '600px', margin: '36px auto 0', textAlign: 'left' }}>
            <p className="p" style={{ margin: '0 0 22px' }}>I haven't applied for a job since 2017, because enough people had heard of me that I never had to. None of that was talent. I only started speaking because a room of fifteen people let me.</p>
            <p className="p" style={{ color: '#fff7eb' }}>You can build the same kind of reputation in a few years.</p>
          </div>
        </div>
      </section>

      {/* 05 COMMUNITY */}
      <section style={{ borderTop: '3px solid #3b2470' }}>
        <div className="wrap">
          <p className="k" style={{ color: '#ff4d8d' }}>Stage 05 // The private community</p>
          <h2 className="h2">You join a private community<br />with the other members.</h2>
          <p className="p" id="community" style={{ maxWidth: '900px', margin: '0 0 44px', fontSize: '19px' }}>The community is a private channel on Commune, inside my newsletter The Weekly Shift. The members are engineers who build things, and in Cohort 01 they were helping each other from week one. One member said his new direction came from another member's feedback, one asked another for a call about a design question, and two gave a third outreach tips without being asked. You keep access to the community for life.</p>
          <p className="k" style={{ color: '#40e0e8' }}>Cohort 01 // What members say</p>
          {/* Two columns on a desktop; on a phone they stack, Juan first. */}
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))', gap: '28px' }}>
            <div>
              <JuanVideo />
              <MemberCaption portrait="juan.png" name="Juan Viotti" role="FOUNDER AT SOURCEMETA" />
            </div>
            <div>
              <SamirVideo />
              <MemberCaption portrait="samir.png" name="Samir Amzani" role="SR. TECH STAFF AT APIDECK" />
            </div>
          </div>
        </div>
      </section>

      {/* 06 AUTHOR */}
      <section style={{ borderTop: '3px solid #3b2470', background: '#1a0c38' }}>
        <div className="wrap">
          <p className="k" style={{ color: '#40e0e8' }}>Stage 06 // Who you work with</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '40px 56px' }}>
            <div style={{ flex: '1 1 420px', minWidth: '0', maxWidth: '820px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', margin: '0 0 22px' }}>
                <img src={`${ASSETS}/fran-avatar.png`} alt="Pixel avatar of Fran Méndez" width={1008} height={1008} loading="lazy" style={{ flex: '0 0 auto', width: '96px', height: '96px' }} />
                <div>
                  <h2 className="px" style={{ margin: '0 0 8px', fontSize: 'clamp(18px, 2.4vw, 28px)', lineHeight: '1.4', color: '#fff7eb' }}>FRAN MÉNDEZ</h2>
                  <p className="sk" style={{ margin: '0', fontSize: '14px', letterSpacing: '.1em', color: '#ffd64a' }}>CREATOR OF ASYNCAPI · FOUNDER OF COMMUNE · AUTHOR OF SHIFT</p>
                </div>
              </div>
              <p className="p" style={{ margin: '0 0 16px' }}>I created AsyncAPI, the open standard for asynchronous APIs. Thousands of companies use it, including GitHub, NASA, Adidas, Lego and Citibank, and the Linux Foundation hosts it.</p>
              <p className="p" style={{ margin: '0 0 16px' }}>I'm building Commune, a platform that turns newsletters into communities. The Unrejectable community lives there.</p>
              <p className="p" style={{ margin: '0 0 26px' }}>I wrote Shift after learning that the best technology loses if you can't convince people. Unrejectable applies the same lesson to you and what you build: reputation is what gets good work seen, and you can build one.</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px 20px' }}>
                <a className="btn" href={CHECKOUT_URL} style={{ fontSize: '12px', padding: '14px 18px', borderWidth: '3px' }}>CLAIM YOUR SEAT · {PRICE} <span aria-hidden="true">&gt;</span></a>
                <a className="btn ghost" href={CALL_URL} style={{ fontSize: '12px', padding: '14px 18px', borderWidth: '3px' }}>TALK TO FRAN FIRST</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 07 NOT FOR */}
      <section style={{ borderTop: '3px solid #3b2470' }}>
        <div className="wrap">
          <p className="k" style={{ color: '#ff746e' }}>Stage 07 // Who should not buy</p>
          <h2 className="h2">Don't buy this if one of these describes you.</h2>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
            <div className="card"><p className="px" style={{ margin: '0 0 16px', fontSize: '11px', color: '#ff746e' }}>GAME OVER</p><h3>You want the reputation more than the work</h3><p>Talking about your work amplifies what is there. If nothing is there, you end up loud and hollow, and people can tell. This is for people who build things and never mention them.</p></div>
            <div className="card"><p className="px" style={{ margin: '0 0 16px', fontSize: '11px', color: '#ff746e' }}>GAME OVER</p><h3>You need a job in six weeks</h3><p>Reputation takes years to build. Send the applications, take the job, and come back once you're employed.</p></div>
            <div className="card"><p className="px" style={{ margin: '0 0 16px', fontSize: '11px', color: '#ff746e' }}>GAME OVER</p><h3>You think the game is rigged</h3><p>If you believe individuals stand no chance against luck, money and reach, I won't try to argue you out of it. I believed it for a decade about a project sitting on my own hard drive.</p></div>
            <div className="card"><p className="px" style={{ margin: '0 0 16px', fontSize: '11px', color: '#ff746e' }}>GAME OVER</p><h3>You have no room to think right now</h3><p>Unrejectable starts as a change in how you think, and that takes room, especially early on. If you're overloaded, come back when you have the room.</p></div>
          </div>
          <p className="p" style={{ maxWidth: '600px', margin: '40px auto 0', textAlign: 'center', fontSize: '19px' }}>I'd rather lose the sale than take money from someone this can't help. If none of the four describes you, this is for you.</p>
        </div>
      </section>

      {/* CTA */}
      <section id="claim" style={{ position: 'relative', overflow: 'hidden', borderTop: '3px solid #ff4d8d', background: 'linear-gradient(#0e061c 0%, #2a0f4d 60%, #61137c 100%)' }}>
        <div style={{ position: 'relative', zIndex: '2', maxWidth: '760px', margin: '0 auto', padding: '40px 24px 158px', boxSizing: 'border-box', textAlign: 'center' }}>
          <p className="k" style={{ color: '#ffd64a' }}>Cohort {COHORT} · Starts {STARTS_LONG}</p>
          <h2 className="h2" style={{ marginBottom: '30px' }}>{CTA_HEADING}</h2>
          <p className="sk" style={{ margin: '0 0 14px', fontSize: '14px', letterSpacing: '.12em', color: '#40e0e8' }}>PLAYER SELECT</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px', margin: '0 0 26px' }}>
            {SLOTS.map((s) =>
              s.you ? (
                <a key={s.id} className="sk seat" href={CHECKOUT_URL} aria-label="Claim this seat" style={{ display: 'block', textDecoration: 'none', cursor: 'pointer', width: '96px', padding: '12px 0', boxSizing: 'border-box', border: `3px solid ${s.border}`, background: s.bg, color: s.fg }}>
                  <PixelPerson fill={s.person} />
                  <div className="px" style={{ margin: '0 0 8px', fontSize: '14px' }}>{s.id}</div>
                  <div className="blink" style={{ fontSize: '14px', letterSpacing: '.08em' }}>{s.state}</div>
                </a>
              ) : (
                <div key={s.id} className="sk" style={{ width: '96px', padding: '12px 0', boxSizing: 'border-box', border: `3px solid ${s.border}`, background: s.bg, color: s.fg }}>
                  <PixelPerson fill={s.person} />
                  <div className="px" style={{ margin: '0 0 8px', fontSize: '14px' }}>{s.id}</div>
                  <div style={{ fontSize: '14px', letterSpacing: '.08em' }}>{s.state}</div>
                </div>
              ),
            )}
          </div>
          {countdownLabel && (
            <p className="sk" style={{ display: 'inline-block', margin: '0 0 22px', padding: '7px 12px', fontSize: '15px', letterSpacing: '.08em', color: '#0e061c', background: '#ff746e' }}>{countdownLabel}</p>
          )}
          <p className="p" style={{ margin: '0 auto 34px', maxWidth: '520px', color: '#fff7eb' }}>{PRICE}. You pay at checkout, with a full refund any time before we start.</p>
          <a className="btn" href={CHECKOUT_URL} style={{ fontSize: 'clamp(12px, 1.6vw, 17px)', padding: '22px 26px' }}>CLAIM YOUR SEAT · {PRICE} <span aria-hidden="true">&gt;</span></a>
          <p style={{ margin: '30px 0 0' }}><a className="btn ghost" href={CALL_URL} style={{ fontSize: '12px', padding: '14px 18px', borderWidth: '3px' }}>TALK TO FRAN FIRST</a></p>
          <div style={{ maxWidth: '680px', margin: '34px auto 0', padding: '20px', boxSizing: 'border-box', background: '#150a2e', border: '3px solid #6b55a0', textAlign: 'left' }}>
            <SignupForm />
          </div>
        </div>
        <GridFloor height={140} />
      </section>

      <ArcadeFooter padding="26px 24px" />
    </ArcadePage>
  );
};

export default Unrejectable;
