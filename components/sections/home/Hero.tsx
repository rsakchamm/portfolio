"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const LINES   = ["Scale", "Intentionally*"];
const SIDEBAR = ["SCALE", "RETENTION", "CONVERSION", "ACQUISITION"];

const dispatch = (name: string) =>
  typeof window !== "undefined" && window.dispatchEvent(new Event(name));

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);
  const router = useRouter();

  // ── Page entrance overlay ────────────────────────────────────
  useEffect(() => {
    const t = setTimeout(() => setRevealed(true), 80);
    return () => clearTimeout(t);
  }, []);

  // ── Mouse proximity morph ────────────────────────────────────
  useEffect(() => {
    let mx = -9999, my = -9999;

    const applyMorph = (ch: HTMLElement) => {
      const r    = ch.getBoundingClientRect();
      const cx   = r.left + r.width / 2;
      const cy   = r.top  + r.height / 2;
      const dist = Math.hypot(mx - cx, my - cy);

      if (dist < 60) {
        ch.style.fontFamily    = "'DM Sans', sans-serif";
        ch.style.fontStyle     = "normal";
        ch.style.fontWeight    = "700";
        ch.style.transform     = `translateY(-18px) rotate(${(Math.random() - 0.5) * 6}deg)`;
        ch.style.letterSpacing = "-0.04em";
      } else if (dist < 120) {
        const t = 1 - (dist - 60) / 60;
        ch.style.fontFamily    = "'Cormorant Garamond', serif";
        ch.style.fontStyle     = "italic";
        ch.style.fontWeight    = "400";
        ch.style.transform     = `translateY(${-(t * 10)}px)`;
        ch.style.letterSpacing = "0.01em";
      } else {
        if (ch.dataset.special === "true") {
          ch.style.fontFamily    = "'Playfair Display', Georgia, serif";
          ch.style.fontStyle     = "italic";
          ch.style.fontWeight    = "400";
          ch.style.transform     = "none";
          ch.style.letterSpacing = "-0.02em";
        } else {
          ch.style.fontFamily    = "'DM Sans', sans-serif";
          ch.style.fontStyle     = "normal";
          ch.style.fontWeight    = "700";
          ch.style.transform     = "none";
          ch.style.letterSpacing = "-0.04em";
        }
      }
    };

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      const section = sectionRef.current;
      if (!section) return;
      section.querySelectorAll<HTMLElement>(".h-char").forEach(applyMorph);
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  // ── Auto-morph: cycles 2–4 chars at a time through style variants ───
  useEffect(() => {
    let cancelled = false;

    const VARIANTS = [
      (ch: HTMLElement) => {
        ch.style.fontFamily    = "'Cormorant Garamond', serif";
        ch.style.fontStyle     = "italic";
        ch.style.fontWeight    = "400";
        ch.style.transform     = "translateY(-10px)";
        ch.style.letterSpacing = "0.02em";
      },
      (ch: HTMLElement) => {
        ch.style.fontFamily    = "'DM Sans', sans-serif";
        ch.style.fontStyle     = "normal";
        ch.style.fontWeight    = "700";
        ch.style.transform     = `translateY(-18px) rotate(${(Math.random() - 0.5) * 5}deg)`;
        ch.style.letterSpacing = "-0.04em";
      },
      (ch: HTMLElement) => {
        ch.style.fontFamily    = "'Playfair Display', Georgia, serif";
        ch.style.fontStyle     = "italic";
        ch.style.fontWeight    = "400";
        ch.style.transform     = "translateY(-6px)";
        ch.style.letterSpacing = "-0.02em";
      },
    ];

    const reset = (ch: HTMLElement) => {
      if (ch.dataset.special === "true") {
        ch.style.fontFamily    = "'Playfair Display', Georgia, serif";
        ch.style.fontStyle     = "italic";
        ch.style.fontWeight    = "400";
        ch.style.transform     = "none";
        ch.style.letterSpacing = "-0.02em";
      } else {
        ch.style.fontFamily    = "'DM Sans', sans-serif";
        ch.style.fontStyle     = "normal";
        ch.style.fontWeight    = "700";
        ch.style.transform     = "none";
        ch.style.letterSpacing = "-0.04em";
      }
    };

    const run = () => {
      if (cancelled) return;
      const section = sectionRef.current;
      if (!section) { setTimeout(run, 900); return; }

      const chars = Array.from(section.querySelectorAll<HTMLElement>(".h-char"))
        .filter(ch => ch.textContent !== "\u00A0"); // skip spaces

      if (chars.length) {
        const count    = 2 + Math.floor(Math.random() * 3); // 2, 3 or 4
        const start    = Math.floor(Math.random() * Math.max(1, chars.length - count + 1));
        const selected = chars.slice(start, start + count);
        const variant  = VARIANTS[Math.floor(Math.random() * VARIANTS.length)];

        selected.forEach(ch => variant(ch));
        const hold = 180 + Math.random() * 220;
        setTimeout(() => { if (!cancelled) selected.forEach(reset); }, hold);
      }

      setTimeout(run, 200 + Math.random() * 250);
    };

    setTimeout(run, 400); // initial delay after page load
    return () => { cancelled = true; };
  }, []);

  const renderLine = (text: string) =>
    text.split("").map((ch, i) => {
      const isSpecial = ch === "\u2019" || (i > 0 && text[i - 1] === "\u2019" && ch === "s");
      return (
        <span
          key={i}
          className="h-char"
          data-special={isSpecial ? "true" : undefined}
          style={{
            display: "inline-block",
            ...(isSpecial ? {
              fontFamily:    "'Playfair Display', Georgia, serif",
              fontStyle:     "italic",
              fontWeight:    "400",
              letterSpacing: "-0.02em",
            } : {}),
            transition:
              "font-family 0.24s cubic-bezier(0.16,1,0.3,1)," +
              "font-style  0.24s cubic-bezier(0.16,1,0.3,1)," +
              "font-weight 0.24s cubic-bezier(0.16,1,0.3,1)," +
              "transform   0.30s cubic-bezier(0.16,1,0.3,1)," +
              "letter-spacing 0.24s",
          }}
        >
          {ch === " " ? "\u00A0" : ch}
        </span>
      );
    });

  return (
    <>
      <style>{`
        .hero-body-wrap {
          padding-left:   clamp(20px, 45vw, 680px);
          padding-right:  clamp(20px, 4vw, 72px);
          padding-top:    clamp(72px, 12vh, 130px);
          padding-bottom: 0;
          opacity: 0;
          transform: translateY(18px);
          transition: opacity 1.1s cubic-bezier(0.16,1,0.3,1) 0.5s,
                      transform 1.1s cubic-bezier(0.16,1,0.3,1) 0.5s;
        }
        .hero-body-wrap.in { opacity: 1; transform: translateY(0); }
        @media (max-width: 860px) {
          .hero-body-wrap { padding-left: clamp(20px, 5vw, 40px); }
        }

        .hero-display-line {
          font-family:    'DM Sans', sans-serif;
          font-weight:    700;
          font-size:      clamp(61px, 10.5vw, 169px);
          line-height:    0.9;
          letter-spacing: -0.04em;
          color:          #0a0a0a;
          padding:        0 clamp(14px, 2.5vw, 44px);
          display:        block;
          user-select:    none;
        }
        @media (max-width: 600px) {
          .hero-display-line { font-size: clamp(39px, 12.5vw, 69px); }
        }

        .hero-lets-create {
          font-family:     'DM Sans', sans-serif;
          font-size:       15px;
          font-weight:     300;
          color:           #0a0a0a;
          text-decoration: none;
          letter-spacing:  0;
          transition:      opacity 0.2s;
        }
        .hero-lets-create:hover { opacity: 0.4; }

        .hero-sidebar {
          position:       absolute;
          right:          clamp(10px, 1.5vw, 24px);
          bottom:         clamp(12px, 2vh, 24px);
          display:        flex;
          flex-direction: column;
          align-items:    center;
          gap:            20px;
        }
        .hero-sidebar span {
          writing-mode:   vertical-rl;
          transform:      rotate(180deg) translateY(8px);
          font-family:    'DM Sans', sans-serif;
          font-size:      13px;
          font-weight:    400;
          letter-spacing: 0.01em;
          text-transform: uppercase;
          color:          rgba(10,10,10,0.85);
          display:        block;
          opacity: 0;
          transition: opacity 0.7s cubic-bezier(0.16,1,0.3,1),
                      transform 0.7s cubic-bezier(0.16,1,0.3,1);
        }
        .hero-sidebar.in span:nth-child(1) { opacity:1; transform:rotate(180deg); transition-delay:0.7s; }
        .hero-sidebar.in span:nth-child(2) { opacity:1; transform:rotate(180deg); transition-delay:0.82s; }
        .hero-sidebar.in span:nth-child(3) { opacity:1; transform:rotate(180deg); transition-delay:0.94s; }
        .hero-sidebar.in span:nth-child(4) { opacity:1; transform:rotate(180deg); transition-delay:1.06s; }
        @media (max-width: 680px) {
          .hero-sidebar { display: none; }
        }

        .hero-display-area {
          opacity: 0;
          transform: translateY(22px);
          transition: opacity 1s cubic-bezier(0.16,1,0.3,1) 0.28s,
                      transform 1s cubic-bezier(0.16,1,0.3,1) 0.28s;
        }
        .hero-display-area.in { opacity: 1; transform: translateY(0); }
      `}</style>

      {/* ── Page entrance overlay ── */}
      <div style={{
        position:      "fixed",
        inset:         0,
        background:    "#ffffff",
        zIndex:        9998,
        opacity:       revealed ? 0 : 1,
        transition:    "opacity 1.4s cubic-bezier(0.16,1,0.3,1)",
        pointerEvents: "none",
      }} />

      <section ref={sectionRef} style={{
        position:      "relative",
        height:        "100svh",
        maxHeight:     "100svh",
        paddingTop:    "52px",
        background:    "#ffffff",
        display:       "flex",
        flexDirection: "column",
        overflow:      "visible",
      }}>

        {/* ── Body text + CTA ── */}
        <div className={`hero-body-wrap${revealed ? " in" : ""}`}>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize:   "15px",
            fontWeight: 300,
            lineHeight: 1.75,
            color:      "#0a0a0a",
            maxWidth:   "520px",
          }}>{"I design digital experiences and marketing systems that turn attention into lasting business growth. I spend an unhealthy amount of time thinking about why businesses scale or fail. I build revenue systems that remove friction, create momentum, and help ambitious businesses grow with confidence."}</p>

          <Link
            href="/contact"
            className="hero-lets-create"
            style={{ marginTop: "64px", display: "block", textAlign: "center", maxWidth: "520px" }}
            onPointerEnter={() => dispatch("cursor:view")}
            onPointerLeave={() => dispatch("cursor:off")}
            onClick={() => dispatch("cursor:off")}
          >
            Let&rsquo;s Create
          </Link>
        </div>

        {/* spacer */}
        <div style={{ flex: 1 }} />

        {/* ── Bottom-right vertical index ── */}
        <div className={`hero-sidebar${revealed ? " in" : ""}`}>
          {SIDEBAR.map(word => <span key={word}>{word}</span>)}
        </div>

        {/* ── Display text — pinned to bottom ── */}
        <div className={`hero-display-area${revealed ? " in" : ""}`} style={{ paddingBottom: 0 }}>
          {LINES.map((line, li) => (
            <div key={li} className="hero-display-line">
              <span
                style={{ display: "inline-block", cursor: "none" }}
                onPointerEnter={() => dispatch("cursor:on")}
                onPointerLeave={() => dispatch("cursor:off")}
                onClick={() => { dispatch("cursor:off"); router.push("/contact"); }}
              >
                {renderLine(line)}
              </span>
            </div>
          ))}
        </div>

      </section>
    </>
  );
}
