"use client";
import { useEffect, useRef } from "react";

const GLYPHS =
  "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン" +
  "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん" +
  "अआइईउऊकखगघचजटडतदनपफबभमयरलवशसह" +
  "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ" +
  "0123456789!@#$%^&*_+-=[]{}|:<>?~`\\日本漢字記号収益";

// Genuine, specific testimonials
const TESTIMONIALS = [
  { line1: "Honestly didn't expect much.",         line2: "Then Q3 happened and we stopped doubting it." },
  { line1: "We were bleeding on paid.",            line2: "Within six weeks the unit economics made sense again." },
  { line1: "Three agencies before this one.",      line2: "This is the one we actually stayed with." },
  { line1: "ROAS went from 1.4 to 3.8",           line2: "without touching a single creative asset." },
  { line1: "Retention was our blind spot.",        line2: "We didn't know that until they showed us the data." },
  { line1: "November was our best month ever.",    line2: "£180K. We'd never seen that number before." },
  { line1: "We stopped guessing why people left.", line2: "Now we know exactly why they stay." },
  { line1: "The system outlasted the campaign.",   line2: "That was precisely the point." },
  { line1: "CAC down. AOV up. Same month.",        line2: "I genuinely didn't think that was possible simultaneously." },
  { line1: "Just send them the brief.",            line2: "They already know what to do with it." },
  { line1: "Performance agencies talk numbers.",   line2: "These people understand what's behind them." },
  { line1: "First profitable Black Friday",        line2: "in four years of trying to get there." },
  { line1: "I was sceptical about the timeline.",  line2: "They were done before we expected it." },
  { line1: "Six weeks in we doubled the budget.",  line2: "That's never happened with any agency before." },
  { line1: "It doesn't feel like an agency.",      line2: "More like a co-founder who knows their numbers." },
  { line1: "The thinking is what separates them.", line2: "Anyone can report. Very few can diagnose." },
  { line1: "We'd plateaued for eight months.",     line2: "They found the ceiling and broke through it." },
  { line1: "Acquisition was never the problem.",   line2: "They found that out before we did." },
  { line1: "The second month was better.",         line2: "The third was better still. That's the pattern." },
  { line1: "Quietly one of the best decisions",    line2: "we made for the business this year." },
];

const ease = (t: number) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

const setScramble = (el: HTMLElement | null, text: string, t: number) => {
  if (!el) return;
  const e = ease(Math.max(0, Math.min(1, t)));
  el.textContent = text.split("").map((ch, i) => {
    if (ch === " ") return " ";
    return e > (i / text.length) * 0.55 + 0.45
      ? ch
      : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
  }).join("");
};

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const l1Ref      = useRef<HTMLSpanElement>(null);
  const l2Ref      = useRef<HTMLSpanElement>(null);
  const cancelRef  = useRef(false);

  useEffect(() => {
    cancelRef.current = false;
    let idx = 0;

    const SCRAMBLE_IN  = 1800;
    const HOLD         = 4200;
    const SCRAMBLE_OUT = 1200;

    const animate = (ms: number, cb: (t: number) => void): Promise<void> =>
      new Promise(resolve => {
        const start = performance.now();
        const frame = (now: number) => {
          if (cancelRef.current) { resolve(); return; }
          const t = Math.min((now - start) / ms, 1);
          cb(t);
          t < 1 ? requestAnimationFrame(frame) : resolve();
        };
        requestAnimationFrame(frame);
      });

    const sleep = (ms: number) => new Promise<void>(r => setTimeout(r, ms));

    const cycle = async () => {
      while (!cancelRef.current) {
        const t = TESTIMONIALS[idx];
        await animate(SCRAMBLE_IN, p => {
          setScramble(l1Ref.current, t.line1, p);
          setScramble(l2Ref.current, t.line2, p * 0.86);
        });
        if (l1Ref.current) l1Ref.current.textContent = t.line1;
        if (l2Ref.current) l2Ref.current.textContent = t.line2;
        await sleep(HOLD);
        if (cancelRef.current) break;
        await animate(SCRAMBLE_OUT, p => {
          setScramble(l1Ref.current, t.line1, 1 - p);
          setScramble(l2Ref.current, t.line2, (1 - p) * 0.86);
        });
        idx = (idx + 1) % TESTIMONIALS.length;
      }
    };
    cycle();
    return () => { cancelRef.current = true; };
  }, []);

  // Entrance fade
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    el.style.opacity    = "0";
    el.style.transition = "opacity 1.4s cubic-bezier(0.16,1,0.3,1)";
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.style.opacity = "1"; obs.disconnect(); } },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <style>{`
        .tm-section {
          position:        relative;
          height:          100svh;
          display:         flex;
          align-items:     center;
          justify-content: center;
          overflow:        hidden;
          background:      #0a0a0a;
        }

        /* Video background */
        .tm-video {
          position:   absolute;
          inset:      0;
          width:      100%;
          height:     100%;
          object-fit: cover;
          z-index:    0;
        }

        /* Subtle overlay — just enough to keep text readable */
        .tm-overlay {
          position:   absolute;
          inset:      0;
          background: rgba(0,0,0,0.18);
          z-index:    1;
        }

        /* All content above video */
        .tm-content { position: relative; z-index: 2; width: 100%; height: 100%; }

        /* Centre cycling testimonial */
        .tm-center {
          position:        absolute;
          top:             50%;
          left:            50%;
          transform:       translate(-50%, -50%);
          text-align:      center;
          user-select:     none;
          width:           100%;
        }
        .tm-line {
          display:        block;
          font-family:    'DM Sans', sans-serif;
          font-size:      clamp(14px, 2vw, 22px);
          font-weight:    300;
          line-height:    1.65;
          letter-spacing: 0.01em;
          color:          rgba(255,255,255,0.85);
          min-height:     1.65em;
        }

        /* Bottom-left — vertical Japanese brand mark */
        .tm-brand {
          position:       absolute;
          bottom:         clamp(36px, 5vh, 64px);
          left:           clamp(40px, 6vw, 96px);
          display:        flex;
          flex-direction: column;
          align-items:    flex-start;
          gap:            14px;
        }
        .tm-brand-rule {
          width:      36px;
          height:     1px;
          background: rgba(255,255,255,0.7);
        }
        .tm-brand-text {
          writing-mode:     vertical-rl;
          text-orientation: upright;
          font-family:      system-ui, 'Hiragino Sans', sans-serif;
          font-size:        13px;
          font-weight:      400;
          letter-spacing:   0.12em;
          color:            #ffffff;
          line-height:      1;
        }
        @media (max-width: 768px) {
          .tm-center { width: 88vw; }
          .tm-line   { font-size: clamp(13px, 3.5vw, 18px); }
          .tm-brand  { display: none; }
        }
      `}</style>

      <section className="tm-section" ref={sectionRef} data-dark>

        {/* Background video */}
        {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
        <video
          className="tm-video"
          src="/bg.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="tm-overlay" />

        <div className="tm-content">

          {/* Centre */}
          <div className="tm-center">
            <span className="tm-line" ref={l1Ref}>&nbsp;</span>
            <span className="tm-line" ref={l2Ref}>&nbsp;</span>
          </div>

          {/* Bottom-left — vertical Japanese brand mark */}
          <div className="tm-brand">
            <div className="tm-brand-rule" />
            <span className="tm-brand-text">収益システム</span>
          </div>

        </div>
      </section>
    </>
  );
}
