"use client";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

const dispatch = (name: string) =>
  typeof window !== "undefined" && window.dispatchEvent(new Event(name));

// align: where the frame sits horizontally in the panel
// panelExtra: additional styles merged onto the panel div
const IMAGES = [
  { src: "/work/zara/3.png",  pos: "center 15%", align: "center", panelExtra: {} },
  { src: "/work/zara/9.png",  pos: "center top",  align: "left",   panelExtra: {} },
  { src: "/work/hm/6.png",    pos: "center 8%",   align: "right",  panelExtra: {} },
  { src: "/work/zara/12.png", pos: "center 10%",  align: "left",   panelExtra: {} },
  // Panel 4: shift centered image left so SCALING text has room on the right
  { src: "/work/hm/3.png",    pos: "center 15%",  align: "center", panelExtra: { paddingRight: "clamp(120px,18vw,280px)" } },
];

const N = IMAGES.length;

// Editorial text per panel — no headlines, floating in whitespace
const EDITORIALS: { text: string; style: React.CSSProperties }[] = [
  {
    text: "Every pound of paid media is a test of message-market fit. We architect campaigns that don't just buy attention — they earn it, measure it, and compound it into predictable, scalable revenue.",
    style: { top: "50%", left: "clamp(48px, 6vw, 96px)", transform: "translateY(-50%)", maxWidth: 240, textAlign: "left" },
  },
  {
    text: "Social is not a broadcast channel. It is a two-way system where brand perception is built one interaction at a time. We design social presences that accumulate trust faster than algorithms change.",
    style: { top: "37%", left: "52%", transform: "translateY(-50%)", maxWidth: 240, textAlign: "left" },
  },
  {
    text: "The difference between a visitor and a customer is a fraction of a second of doubt. We remove that doubt through precise design decisions — every element tested, every flow optimised.",
    style: { top: "50%", left: "clamp(48px, 6vw, 96px)", transform: "translateY(-50%)", maxWidth: 240, textAlign: "left" },
  },
  {
    text: "Acquisition is expensive. Retention is compounding. We build the post-purchase systems that turn first-time buyers into advocates — and advocates into the most efficient sales channel you have.",
    style: { top: "42%", right: "clamp(48px, 6vw, 96px)", transform: "translateY(-50%)", maxWidth: 240, textAlign: "right" },
  },
  {
    text: "Scale is not a size problem — it is a systems problem. The businesses that grow without breaking are the ones that designed for growth from the start. We help you become one of them.",
    style: { top: "53%", left: "clamp(48px, 6vw, 96px)", transform: "translateY(-50%)", maxWidth: 240, textAlign: "left" },
  },
];

// Small Japanese editorial line per panel
const JAPANESE: { text: string; style: React.CSSProperties }[] = [
  { text: "広告は需要を生み出さない。それを明らかにする。",   style: { top: "32%", right: "clamp(40px,7vw,110px)", textAlign: "right" } },
  { text: "注目は消え、評判は積み重なる。",                   style: { top: "62%", right: "clamp(40px,5vw,72px)",  textAlign: "right" } },
  { text: "迷いを取り除くことが、成果を生む。",               style: { top: "74%", left: "44%",                   textAlign: "left"  } },
  { text: "二度目の購買こそ、事業の礎となる。",               style: { top: "36%", left: "52%",                   textAlign: "left"  } },
  { text: "システムは拡張する。広告費ではなく。",             style: { top: "68%", left: "58%",                   textAlign: "left"  } },
];

// Large display word(s) per panel — editorial positioning
const HEADLINES: { lines: string[]; wrapStyle: React.CSSProperties }[] = [
  {
    // Panel 0 — right corner, stacked vertically
    lines: ["PAID", "MEDIA"],
    wrapStyle: { bottom: "clamp(40px,5vh,72px)", right: "clamp(40px,5vw,72px)", textAlign: "right" },
  },
  {
    // Panel 1 — bottom centre-right, single line
    lines: ["SOCIAL MEDIA"],
    wrapStyle: { bottom: "clamp(40px,5vh,72px)", left: "38%", textAlign: "left", whiteSpace: "nowrap" },
  },
  {
    // Panel 2 — top left, single word
    lines: ["CONVERSION"],
    wrapStyle: { top: "clamp(40px,5vh,72px)", left: "clamp(40px,5vw,72px)", textAlign: "left" },
  },
  {
    // Panel 3 — right side, pushed down below paragraph
    lines: ["RETENTION"],
    wrapStyle: { bottom: "clamp(40px,5vh,72px)", right: "clamp(40px,5vw,72px)", textAlign: "right" },
  },
  {
    // Panel 4 — top right, clear of centred image and left paragraph
    lines: ["SCALING"],
    wrapStyle: { top: "clamp(40px,5vh,72px)", right: "clamp(40px,5vw,72px)", textAlign: "right" },
  },
];

// Map align → flex justification + nudge
const alignStyle = (align: string): React.CSSProperties => {
  if (align === "left")   return { justifyContent: "flex-start", paddingLeft:  "clamp(48px, 7vw, 110px)" };
  if (align === "right")  return { justifyContent: "flex-end",   paddingRight: "clamp(48px, 7vw, 110px)" };
  return { justifyContent: "center" };
};

export default function Results() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const panelRefs  = useRef<(HTMLDivElement | null)[]>([]);
  const router     = useRouter();

  // ── Scroll-driven slide-up for panels 1‥N-1 ─────────────────
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const lerps = new Array(N - 1).fill(100);
    let rafId   = 0;

    const tick = () => {
      const rect     = wrapper.getBoundingClientRect();
      const scrolled = -rect.top;
      const vh       = window.innerHeight;

      for (let i = 1; i < N; i++) {
        const local  = scrolled - (i - 1) * vh;
        const raw    = Math.max(0, Math.min(1, local / vh));
        const eased  = 1 - Math.pow(1 - raw, 3);
        const target = (1 - eased) * 100;
        lerps[i - 1] = lerps[i - 1] + (target - lerps[i - 1]) * 0.14;
        const el = panelRefs.current[i];
        if (el) el.style.transform = `translateY(${lerps[i - 1].toFixed(3)}%)`;
      }
    };

    const onScroll = () => { cancelAnimationFrame(rafId); rafId = requestAnimationFrame(tick); };
    window.addEventListener("scroll", onScroll, { passive: true });
    tick();
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(rafId); };
  }, []);

  // ── Panel 0 entrance: whole panel fades + rises in ───────────
  useEffect(() => {
    const el = panelRefs.current[0];
    if (!el) return;
    el.style.opacity   = "0";
    el.style.transform = "translateY(28px)";
    el.style.transition = "opacity 1s cubic-bezier(0.16,1,0.3,1), transform 1s cubic-bezier(0.16,1,0.3,1)";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity   = "1";
          el.style.transform = "translateY(0)";
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        .rs-wrapper { position: relative; height: ${N * 100}svh; }

        .rs-sticky {
          position: sticky; top: 0;
          height: 100svh; overflow: hidden;
          background: #ffffff;
        }

        .rs-panel {
          position:    absolute; inset: 0;
          display:     flex;
          align-items: center;
          background:  #ffffff;
          will-change: transform;
        }
        .rs-panel-over { transform: translateY(100%); }

        .rs-frame {
          position:     relative;
          width:        clamp(240px, 26vw, 420px);
          height:       clamp(340px, 66vh, 620px);
          overflow:     hidden;
          cursor:       none;
          flex-shrink:  0;
        }
        .rs-frame img {
          position:   absolute; inset: 0;
          width:      100%; height: 100%;
          object-fit: cover;
          filter:     none;
        }

        .rs-editorial {
          position:    absolute;
          font-family: 'DM Sans', sans-serif;
          font-size:   13px;
          font-weight: 300;
          line-height: 1.75;
          color:       rgba(10,10,10,0.72);
          pointer-events: none;
          margin: 0;
        }

        .rs-japanese {
          position:       absolute;
          font-family:    system-ui, 'Hiragino Sans', sans-serif;
          font-size:      11px;
          font-weight:    300;
          line-height:    1.8;
          letter-spacing: 0.06em;
          color:          #7B2FBE;
          pointer-events: none;
          margin:         0;
          white-space:    nowrap;
        }

        .rs-headline {
          position:       absolute;
          font-family:    'DM Sans', sans-serif;
          font-size:      clamp(52px, 9vw, 138px);
          font-weight:    700;
          line-height:    0.88;
          letter-spacing: -0.04em;
          color:          #0a0a0a;
          pointer-events: none;
        }

        @media (max-width: 768px) {
          .rs-frame {
            width:  clamp(220px, 72vw, 340px);
            height: clamp(300px, 58vh, 460px);
          }
          .rs-editorial { display: none; }
          .rs-japanese  { display: none; }
          .rs-headline  {
            font-size: clamp(32px, 10vw, 56px);
            bottom: clamp(24px, 4vh, 48px);
            top: auto; left: auto; right: auto;
            width: 100%;
            text-align: center;
          }
        }
      `}</style>

      <div className="rs-wrapper" ref={wrapperRef}>
        <div className="rs-sticky">
          {IMAGES.map((img, i) => (
            <div
              key={i}
              className={`rs-panel${i > 0 ? " rs-panel-over" : ""}`}
              ref={el => { panelRefs.current[i] = el; }}
              style={{ ...alignStyle(img.align), ...img.panelExtra }}
            >
              <div
                className="rs-frame"
                onPointerEnter={() => dispatch("cursor:view")}
                onPointerLeave={() => dispatch("cursor:off")}
                onClick={() => { dispatch("cursor:off"); router.push("/work"); }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.src} alt="" style={{ objectPosition: img.pos }} />
              </div>

              <p className="rs-editorial" style={EDITORIALS[i].style}>
                {EDITORIALS[i].text}
              </p>

              <p className="rs-japanese" style={JAPANESE[i].style}>{JAPANESE[i].text}</p>

              <div className="rs-headline" style={HEADLINES[i].wrapStyle}>
                {HEADLINES[i].lines.map((line, li) => (
                  <div key={li}>{line}</div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
