import { useState, type CSSProperties } from "react";
import { COHORT_01_TESTIMONIALS, type Testimonial } from "@/lib/testimonials";

const ACCENT = "#FEED4E";
const BG = "#09090B";

/* Two across, hairline gaps, same trick as the other card grids on
   /unrejectable. An odd count would strand the last card in a half-empty
   row, so it spans the full width and lays out sideways instead. */
const STYLES = `
.t-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1px;
  background: rgba(255,255,255,0.05);
  border-radius: 16px;
  overflow: hidden;
}
.t-card {
  background: ${BG};
  padding: 36px;
  display: flex;
  flex-direction: column;
  gap: 32px;
  min-width: 0;
}
.t-card-wide {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  align-items: center;
}
.t-text { display: flex; flex-direction: column; flex: 1; min-width: 0; }
.t-play-btn { transition: transform 0.15s; }
.t-play:hover .t-play-btn { transform: translate(-50%, -50%) scale(1.06) !important; }
.t-play:focus-visible { outline: 2px solid ${ACCENT}; outline-offset: 3px; }
/* One column on phones. The grid has no outer edge to sit inside, so cards
   drop their side padding and line up with the heading; the hairlines
   between them still separate the stories. */
@media (max-width: 768px) {
  .t-grid { grid-template-columns: 1fr; border-radius: 0; }
  .t-card { padding: 36px 0; gap: 28px; }
  .t-card:first-child { padding-top: 0; }
  .t-card-wide { display: flex; }
}
`;

const frame: CSSProperties = {
  position: "relative",
  width: "100%",
  aspectRatio: "16 / 9",
  borderRadius: "10px",
  overflow: "hidden",
  background: "#0E0E11",
  border: "1px solid rgba(255,255,255,0.07)",
};

const PlayIcon = ({ fill }: { fill: string }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill={fill} aria-hidden>
    <path d="M8 5v14l11-7z" />
  </svg>
);

const firstName = (t: Testimonial) => t.name.split(" ")[0];

const initials = (name: string) => {
  const words = name.split(/\s+/).filter(Boolean);
  const first = words[0]?.[0] ?? "";
  const last = words.length > 1 ? words[words.length - 1][0] : "";
  return (first + last).toUpperCase();
};

/* Click-to-load: the thumbnail is one image, the YouTube player (and its
   half-megabyte of script) only loads once someone asks for it. */
const Video = ({ t }: { t: Testimonial }) => {
  const [playing, setPlaying] = useState(false);

  if (!t.youtubeId) {
    return (
      <div
        role="img"
        aria-label={`Video from ${t.name} coming soon`}
        style={{
          ...frame,
          background:
            "radial-gradient(ellipse 60% 70% at 50% 50%, rgba(254,237,78,0.06), transparent 70%), #0E0E11",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "14px",
        }}
      >
        <div
          style={{
            width: "56px",
            height: "56px",
            borderRadius: "50%",
            border: "1px solid rgba(254,237,78,0.35)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            paddingLeft: "3px",
          }}
        >
          <PlayIcon fill="rgba(254,237,78,0.7)" />
        </div>
        <p
          style={{
            margin: 0,
            fontFamily: "ui-monospace, 'SF Mono', Menlo, Consolas, monospace",
            fontSize: "11px",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#71717A",
          }}
        >
          Video coming soon
        </p>
      </div>
    );
  }

  if (playing) {
    return (
      <div style={frame}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${t.youtubeId}?autoplay=1&rel=0`}
          title={`${t.name} on Unrejectable`}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            border: 0,
          }}
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      className="t-play"
      onClick={() => setPlaying(true)}
      aria-label={`Play ${firstName(t)}'s video`}
      style={{
        ...frame,
        display: "block",
        padding: 0,
        cursor: "pointer",
        font: "inherit",
      }}
    >
      <img
        src={`https://i.ytimg.com/vi/${t.youtubeId}/hqdefault.jpg`}
        alt=""
        loading="lazy"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
      <span
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(9,9,11,0.85), rgba(9,9,11,0.15) 55%, rgba(9,9,11,0.25))",
        }}
      />
      <span
        className="t-play-btn"
        aria-hidden
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "64px",
          height: "64px",
          borderRadius: "50%",
          background: ACCENT,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          paddingLeft: "3px",
          boxShadow: "0 0 32px rgba(254,237,78,0.35)",
        }}
      >
        <PlayIcon fill={BG} />
      </span>
      <span
        aria-hidden
        style={{
          position: "absolute",
          left: "18px",
          bottom: "14px",
          fontSize: "13px",
          fontWeight: 600,
          color: "#FAFAFA",
          letterSpacing: "-0.01em",
        }}
      >
        Watch {firstName(t)}
      </span>
    </button>
  );
};

const Avatar = ({ t }: { t: Testimonial }) => {
  const size = "44px";
  const ring = "1.5px solid rgba(254,237,78,0.3)";
  if (t.photo) {
    return (
      <img
        src={t.photo}
        alt=""
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          objectFit: "cover",
          border: ring,
          flexShrink: 0,
        }}
      />
    );
  }
  return (
    <span
      aria-hidden
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        border: ring,
        background: "rgba(254,237,78,0.06)",
        color: ACCENT,
        fontSize: "14px",
        fontWeight: 700,
        letterSpacing: "0.02em",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      {initials(t.name)}
    </span>
  );
};

const Card = ({ t, wide }: { t: Testimonial; wide: boolean }) => (
  <figure className={wide ? "t-card t-card-wide" : "t-card"} style={{ margin: 0 }}>
    <Video t={t} />

    <div className="t-text">
      <span
        aria-hidden
        style={{
          fontFamily: "Georgia, serif",
          fontSize: "64px",
          lineHeight: 0.6,
          height: "28px",
          color: ACCENT,
          opacity: 0.45,
          userSelect: "none",
        }}
      >
        &ldquo;
      </span>
      <blockquote style={{ margin: 0 }}>
        <p
          style={{
            margin: 0,
            fontSize: "clamp(21px, 2.3vw, 26px)",
            fontWeight: 800,
            letterSpacing: "-0.025em",
            lineHeight: 1.25,
            color: "#FAFAFA",
          }}
        >
          {t.headline}
        </p>
        {t.body && (
          <p
            style={{
              margin: "16px 0 0",
              fontSize: "15.5px",
              lineHeight: 1.7,
              color: "#A1A1AA",
            }}
          >
            {t.body}
          </p>
        )}
      </blockquote>

      <figcaption
        style={{
          display: "flex",
          alignItems: "center",
          gap: "14px",
          marginTop: "auto",
          paddingTop: "28px",
        }}
      >
        <Avatar t={t} />
        <span style={{ minWidth: 0 }}>
          <span
            style={{
              display: "block",
              fontSize: "15px",
              fontWeight: 700,
              color: "#FAFAFA",
              letterSpacing: "-0.01em",
            }}
          >
            {t.name}
          </span>
          <span
            style={{
              display: "block",
              fontSize: "13px",
              color: "#A1A1AA",
              marginTop: "2px",
            }}
          >
            {t.role}
          </span>
        </span>
      </figcaption>
    </div>
  </figure>
);

/** "In their words" section for /unrejectable. Renders nothing until there's a non-draft testimonial. */
export const Testimonials = () => {
  const items = COHORT_01_TESTIMONIALS.filter(
    (t) => import.meta.env.DEV || !t.draft,
  );
  if (items.length === 0) return null;
  const odd = items.length % 2 === 1;

  return (
    <section
      id="cohort-01"
      className="section-pad"
      style={{
        padding: "120px 2rem",
        borderTop: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <p
          style={{
            fontSize: "11px",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: ACCENT,
            marginBottom: "20px",
            fontWeight: 700,
          }}
        >
          Cohort 01
        </p>
        <h2
          style={{
            fontSize: "clamp(36px, 6vw, 72px)",
            fontWeight: 900,
            letterSpacing: "-0.04em",
            lineHeight: 0.95,
            marginBottom: "28px",
          }}
        >
          They went first.
        </h2>
        <p
          style={{
            color: "#A1A1AA",
            fontSize: "19px",
            lineHeight: 1.7,
            maxWidth: "600px",
            marginBottom: "64px",
          }}
        >
          Five engineers did the first four weeks in October and November, on
          their own work, in public. This is what they&apos;d tell you.
        </p>

        <div className="t-grid">
          {items.map((t, i) => (
            <Card key={t.name} t={t} wide={odd && i === items.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
};
