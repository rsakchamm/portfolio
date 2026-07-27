"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const TAGLINE = [
  { text: "Authenticity ", serif: false },
  { text: "is ",           serif: true  },
  { text: "necessity.",    serif: false },
];

const TYPEWRITER = [
  "Revenue systems built to compound.",
  "Turning attention into lasting growth.",
  "Where strategy meets execution.",
  "Designed for brands that think in decades.",
];

export default function Collage() {
  const sectionRef = useRef<HTMLElement>(null);
  const cursorRef  = useRef<HTMLDivElement>(null);
  const [ctaHover, setCtaHover] = useState(false);

  // Typewriter
  const [displayed, setDisplayed] = useState("");
  const [lineIdx,   setLineIdx]   = useState(0);
  const [phase,     setPhase]     = useState<"type"|"hold"|"erase">("type");
  const charIdx = useRef(0);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const line = TYPEWRITER[lineIdx];
    const tick = () => {
      if (phase === "type") {
        charIdx.current++;
        setDisplayed(line.slice(0, charIdx.current));
        if (charIdx.current >= line.length) { setPhase("hold"); timer = setTimeout(tick, 2000); }
        else timer = setTimeout(tick, 50 + Math.random() * 28);
      } else if (phase === "hold") {
        setPhase("erase"); timer = setTimeout(tick, 30);
      } else {
        charIdx.current--;
        setDisplayed(line.slice(0, charIdx.current));
        if (charIdx.current <= 0) {
          setLineIdx(i => (i + 1) % TYPEWRITER.length);
          setPhase("type");
          timer = setTimeout(tick, 360);
        } else timer = setTimeout(tick, 26 + Math.random() * 16);
      }
    };
    timer = setTimeout(tick, 60);
    return () => clearTimeout(timer);
  }, [phase, lineIdx]); // eslint-disable-line react-hooks/exhaustive-deps

  // Entrance fade
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    el.style.opacity    = "0";
    el.style.transition = "opacity 1.2s cubic-bezier(0.16,1,0.3,1)";
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.style.opacity = "1"; obs.disconnect(); } },
      { threshold: 0.04 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Smooth cursor tracking
  const tx = useRef(0), ty = useRef(0), cx = useRef(0), cy = useRef(0), raf = useRef(0);
  useEffect(() => {
    const onMove = (e: MouseEvent) => { tx.current = e.clientX; ty.current = e.clientY; };
    window.addEventListener("mousemove", onMove);
    const animate = () => {
      cx.current += (tx.current - cx.current) * 0.12;
      cy.current += (ty.current - cy.current) * 0.12;
      if (cursorRef.current) {
        cursorRef.current.style.left = cx.current + "px";
        cursorRef.current.style.top  = cy.current + "px";
      }
      raf.current = requestAnimationFrame(animate);
    };
    raf.current = requestAnimationFrame(animate);
    return () => { window.removeEventListener("mousemove", onMove); cancelAnimationFrame(raf.current); };
  }, []);

  return (
    <>
      <style>{`
        .cg-section {
          position:   relative;
          height:     100svh;
          overflow:   hidden;
          background: #ffffff;
        }

        /* ── Left — vertical Japanese ── */
        .cg-jp-left {
          position:  absolute;
          left:      clamp(28px, 4.5vw, 64px);
          top:       clamp(110px, 16vh, 180px);
          display:   flex;
          flex-direction: row;
          gap:       14px;
        }
        .cg-jp {
          writing-mode:    vertical-rl;
          text-orientation: mixed;
          font-family:     'Hiragino Mincho Pro','Yu Mincho','Noto Serif JP',Georgia,serif;
          font-size:       13px;
          font-weight:     300;
          color:           #7B2FBE;
          letter-spacing:  0.18em;
          line-height:     2;
        }

        /* ── Centre — original tagline + typewriter ── */
        .cg-center {
          position:    absolute;
          top:         42%;
          left:        50%;
          transform:   translate(-50%, -50%);
          text-align:  center;
          white-space: nowrap;
          user-select: none;
          pointer-events: none;
        }
        .cg-tagline {
          display:     block;
          font-size:   clamp(24px, 3.6vw, 52px);
          line-height: 1;
          margin:      0 0 14px;
          color:       #0a0a0a;
        }
        .cg-roman { font-family:'DM Sans',sans-serif; font-weight:300; letter-spacing:-0.02em; }
        .cg-serif { font-family:'Cormorant Garamond',Georgia,serif; font-style:italic; font-weight:400; }
        .cg-typewriter {
          font-family: 'DM Sans', sans-serif;
          font-size:   clamp(11px,1vw,13px);
          font-weight: 300;
          color:       rgba(10,10,10,0.42);
          display:     inline-flex;
          align-items: center;
        }
        .cg-cursor {
          display:    inline-block;
          width:      1.5px; height: 0.88em;
          background: rgba(10,10,10,0.38);
          animation:  cg-blink 0.9s step-end infinite;
          margin-left: 2px;
          vertical-align: middle;
        }
        @keyframes cg-blink { 0%,100%{opacity:1} 50%{opacity:0} }

        /* ── Right — English + CTA ── */
        .cg-br {
          position:   absolute;
          right:      clamp(28px, 5vw, 72px);
          top:        62%;
          transform:  translateY(-50%);
          text-align: right;
        }
        .cg-en-body {
          margin-bottom: 0;
        }
        .cg-en-body p {
          font-family:   'DM Sans', sans-serif;
          font-size:     14px;
          font-weight:   300;
          line-height:   1.55;
          color:         #0a0a0a;
          margin:        0;
          letter-spacing: 0.01em;
        }
        .cg-cta {
          font-family:    'DM Sans', sans-serif;
          font-size:      14px;
          font-weight:    300;
          letter-spacing: 0.01em;
          color:          #0a0a0a;
          text-decoration: none;
          display:        block;
          margin-top:     2.8em;
          cursor:         none;
          transition:     opacity 0.2s;
        }
        .cg-cta:hover { opacity: 0.6; }

        /* ── Magnetic cursor ── */
        .ct-cursor {
          position:  fixed;
          width:     110px; height: 110px;
          border-radius: 50%;
          background: #0a0a0a;
          color:     #ffffff;
          display:   flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap:        5px;
          pointer-events: none;
          z-index:   9999;
          transform: translate(-50%,-50%) scale(0);
          transition: transform 0.5s cubic-bezier(0.16,1,0.3,1), opacity 0.3s;
          opacity:   0;
        }
        .ct-cursor.on { transform: translate(-50%,-50%) scale(1); opacity: 1; }
        .ct-cursor-word {
          font-family:    'DM Sans', sans-serif;
          font-size:      9px;
          font-weight:    400;
          letter-spacing: 0.16em;
          text-transform: uppercase;
        }
        .ct-cursor-arrow { font-size: 16px; }

        @media (max-width: 680px) {
          .cg-center { white-space: normal; width: 80vw; }
          .cg-jp-left { display: none; }
          .cg-cta { cursor: pointer; }
          .ct-cursor { display: none; }
          .cg-br { right: 20px; max-width: 52vw; }
          .cg-en-body p { font-size: 12px; }
          .cg-cta { font-size: 12px; }
        }
        @media (max-width: 480px) {
          .cg-br { display: none; }
        }
      `}</style>

      {/* Magnetic cursor blob */}
      <div ref={cursorRef} className={`ct-cursor${ctaHover ? " on" : ""}`}>
        <span className="ct-cursor-word">Contact</span>
      </div>

      <section className="cg-section" ref={sectionRef}>

        {/* Left — vertical Japanese */}
        <div className="cg-jp-left">
          <span className="cg-jp">プロジェクトへのご相談や</span>
          <span className="cg-jp">お問い合わせはこちらから。</span>
        </div>

        {/* Centre — original tagline + typewriter */}
        <div className="cg-center">
          <span className="cg-tagline">
            {TAGLINE.map((p, i) => (
              <span key={i} className={p.serif ? "cg-serif" : "cg-roman"}>{p.text}</span>
            ))}
          </span>
          <span className="cg-typewriter">
            {displayed}<span className="cg-cursor" />
          </span>
        </div>

        {/* Bottom-right — English body + Contact */}
        <div className="cg-br">
          <div className="cg-en-body">
            <p>If there&rsquo;s a project worth building,</p>
            <p>a brand worth scaling,</p>
            <p>or a conversation worth starting —</p>
            <p>I want in.</p>
          </div>
          <div
            onMouseEnter={() => setCtaHover(true)}
            onMouseLeave={() => setCtaHover(false)}
          >
            <Link href="/contact" className="cg-cta">
              Contact us
            </Link>
          </div>
        </div>

      </section>
    </>
  );
}
