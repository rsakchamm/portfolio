"use client";
import { useEffect, useRef } from "react";

const STATS = [
  {
    figure: "+312%",
    label: "Revenue Growth",
    service: "Full-Funnel System",
    detail: "Rebuilt acquisition, creative, and email flows end-to-end. Growth compounded across six consecutive months.",
  },
  {
    figure: "5.2×",
    label: "ROAS",
    service: "Paid Acquisition System",
    detail: "Restructured campaign architecture and audience layering from scratch. Delivered within eight weeks of launch.",
  },
  {
    figure: "44%",
    label: "Lower CAC",
    service: "Retention System",
    detail: "Shifted spend toward lifecycle and post-purchase sequences. Cost reduction sustained across the full quarter.",
  },
  {
    figure: "£3.1M+",
    label: "Attributed Revenue",
    service: "Revenue System",
    detail: "End-to-end system spanning paid, owned, and conversion channels. Measured over a twelve-month period.",
  },
];

export default function Record() {
  const topRef    = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = topRef.current;
    if (!el) return;
    el.style.opacity    = "0";
    el.style.transform  = "translateY(24px)";
    el.style.transition = "opacity 1.1s cubic-bezier(0.16,1,0.3,1), transform 1.1s cubic-bezier(0.16,1,0.3,1)";
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.style.opacity = "1"; el.style.transform = "translateY(0)"; obs.disconnect(); } },
      { threshold: 0.06 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const el = bottomRef.current;
    if (!el) return;
    el.style.opacity    = "0";
    el.style.transition = "opacity 1.2s cubic-bezier(0.16,1,0.3,1) 0.2s";
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.style.opacity = "1"; obs.disconnect(); } },
      { threshold: 0.06 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <style>{`
        .rec-top {
          background: #ffffff;
          padding: clamp(64px, 9vh, 112px) clamp(24px, 6vw, 96px) clamp(56px, 7vh, 88px);
        }

        /* Header row — headline left, body text anchored bottom-right */
        .rec-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 32px;
          margin-bottom: clamp(40px, 5vh, 64px);
        }
        @media (max-width: 680px) {
          .rec-header { flex-direction: column; align-items: flex-start; gap: 24px; }
        }

        .rec-headline {
          font-family:    'DM Sans', sans-serif;
          font-size:      clamp(42px, 6.5vw, 96px);
          font-weight:    700;
          line-height:    0.92;
          letter-spacing: -0.04em;
          color:          #0a0a0a;
          margin:         0;
          flex-shrink:    0;
        }

        .rec-body {
          font-family: 'DM Sans', sans-serif;
          font-size:   13px;
          font-weight: 300;
          line-height: 1.75;
          color:       rgba(10,10,10,0.52);
          max-width:   280px;
          margin:      0;
          text-align:  right;
          padding-right: clamp(0px, 2vw, 32px);
        }
        @media (max-width: 680px) {
          .rec-body { text-align: left; }
        }

        .rec-rule {
          width:      100%;
          height:     1px;
          background: rgba(10,10,10,0.10);
          margin-bottom: clamp(40px, 6vh, 64px);
        }

        /* Stats grid */
        .rec-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
        }
        @media (max-width: 860px) {
          .rec-stats { grid-template-columns: repeat(2, 1fr); gap: 48px 0; }
        }
        @media (max-width: 480px) {
          .rec-stats { grid-template-columns: 1fr; gap: 40px 0; }
        }

        .rec-stat {
          padding-right: clamp(16px, 2.5vw, 40px);
          border-right:  1px solid rgba(10,10,10,0.09);
        }
        .rec-stat:first-child { padding-left: 0; }
        .rec-stat:last-child  { border-right: none; }
        @media (max-width: 860px) {
          .rec-stat:nth-child(2) { border-right: none; }
          .rec-stat:nth-child(3) { border-right: 1px solid rgba(10,10,10,0.09); }
          .rec-stat:nth-child(4) { border-right: none; }
        }

        .rec-figure {
          font-family:    'DM Sans', sans-serif;
          font-size:      clamp(34px, 4.5vw, 62px);
          font-weight:    700;
          line-height:    1;
          letter-spacing: -0.04em;
          color:          #0a0a0a;
          margin:         0 0 8px;
        }

        .rec-stat-label {
          font-family:    'DM Sans', sans-serif;
          font-size:      10px;
          font-weight:    400;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color:          rgba(10,10,10,0.42);
          margin:         0 0 20px;
        }

        .rec-dash {
          display:       block;
          width:         18px;
          height:        1px;
          background:    rgba(10,10,10,0.25);
          margin-bottom: 16px;
        }

        .rec-service {
          font-family:    'DM Sans', sans-serif;
          font-size:      11px;
          font-weight:    500;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color:          #0a0a0a;
          margin:         0 0 10px;
        }

        .rec-detail {
          font-family: 'DM Sans', sans-serif;
          font-size:   12px;
          font-weight: 300;
          line-height: 1.7;
          color:       rgba(10,10,10,0.48);
          margin:      0;
        }

        /* Bottom panel */
        .rec-bottom {
          background: #0a0a0a;
          padding:    clamp(64px, 9vh, 112px) clamp(24px, 6vw, 96px);
          display:    grid;
          grid-template-columns: 1fr 1fr;
          gap:        clamp(40px, 6vw, 80px);
          align-items: center;
          min-height: 52vh;
        }
        @media (max-width: 680px) {
          .rec-bottom { grid-template-columns: 1fr; }
          .rec-bottom-img { display: none; }
        }

        .rec-conviction {
          font-family:    'DM Sans', sans-serif;
          font-size:      10px;
          font-weight:    400;
          letter-spacing: 0.13em;
          text-transform: uppercase;
          color:          rgba(255,255,255,0.28);
          margin:         0 0 28px;
        }

        .rec-manifesto {
          font-family:    'DM Sans', sans-serif;
          font-size:      clamp(32px, 4.8vw, 66px);
          font-weight:    700;
          line-height:    0.95;
          letter-spacing: -0.04em;
          color:          #ffffff;
          margin:         0 0 48px;
        }

        .rec-manifesto em {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-style:  italic;
          font-weight: 400;
          letter-spacing: -0.02em;
          color:       rgba(255,255,255,0.72);
        }

        .rec-scroll {
          font-family:    'DM Sans', sans-serif;
          font-size:      10px;
          font-weight:    400;
          letter-spacing: 0.13em;
          text-transform: uppercase;
          color:          rgba(255,255,255,0.25);
          display:        flex;
          align-items:    center;
          gap:            10px;
        }

        .rec-bottom-img {
          width:       100%;
          aspect-ratio: 3/4;
          overflow:    hidden;
          max-height:  420px;
        }

        .rec-bottom-img img {
          width:          100%;
          height:         100%;
          object-fit:     cover;
          object-position: center 20%;
          filter:         none;
          opacity:        0.65;
        }
      `}</style>

      {/* ── Top panel ── */}
      <div className="rec-top" ref={topRef}>

        <div className="rec-header">
          <h2 className="rec-headline">Featured<br />Results</h2>
          <p className="rec-body">
            I build revenue infrastructure for brands that refuse to plateau — designed to compound returns, not chase spikes.
          </p>
        </div>

        <div className="rec-rule" />

        <div className="rec-stats">
          {STATS.map((s, i) => (
            <div key={i} className="rec-stat">
              <p className="rec-figure">{s.figure}</p>
              <p className="rec-stat-label">{s.label}</p>
              <span className="rec-dash" />
              <p className="rec-service">{s.service}</p>
              <p className="rec-detail">{s.detail}</p>
            </div>
          ))}
        </div>

      </div>

      {/* ── Bottom panel ── */}
      <div className="rec-bottom" ref={bottomRef} data-dark>

        <div>
          <p className="rec-conviction">My Conviction</p>
          <p className="rec-manifesto">
            Attention fades.<br /><em>Systems</em> compound.
          </p>
          <div className="rec-scroll">
            <span>Scroll to continue</span>
            <span>↓</span>
          </div>
        </div>

        <div className="rec-bottom-img">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/work/zara/3.png" alt="" />
        </div>

      </div>
    </>
  );
}
