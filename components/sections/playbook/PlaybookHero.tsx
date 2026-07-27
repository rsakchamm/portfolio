"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

const ENGLISH  = "Discover the thinking, frameworks, and quiet details behind businesses designed to endure.";
const JP_POOL  = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン征想創継続";

const CARDS = [
  {
    id: "acquisition",
    chapter: "01",
    title: "Acquisition",
    subtitle: "The art of earning attention",
    offset: -Math.PI / 2,
    rx: -18, ry: 12,   // individual 3-D tilt (degrees)
  },
  {
    id: "conversion",
    chapter: "02",
    title: "Conversion",
    subtitle: "From interest to intention",
    offset: 0,
    rx: 10, ry: -22,
  },
  {
    id: "retention",
    chapter: "03",
    title: "Retention",
    subtitle: "The architecture of loyalty",
    offset: Math.PI / 2,
    rx: 16, ry: 10,
  },
  {
    id: "scaling",
    chapter: "04",
    title: "Scaling",
    subtitle: "Systems that compound",
    offset: Math.PI,
    rx: -8, ry: 20,
  },
];

export default function PlaybookHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const orbitRef     = useRef<HTMLDivElement>(null);
  const rafRef       = useRef<number>(0);
  const angleRef     = useRef(0);
  const mouseRef     = useRef({ x: 0, y: 0 });
  const tiltRef      = useRef({ x: 0, y: 0 });
  const hoveredRef   = useRef<string | null>(null);
  const scrollVRef   = useRef(0);
  const [hovered, setHovered]   = useState<string | null>(null);
  const [headline, setHeadline] = useState(
    ENGLISH.split("").map(c => c === " " ? " " : JP_POOL[Math.floor(Math.random() * JP_POOL.length)]).join("")
  );
  const router = useRouter();

  useEffect(() => { hoveredRef.current = hovered; }, [hovered]);

  // One-time entrance: Japanese → English decode
  useEffect(() => {
    const duration = 2200;
    const start    = performance.now();
    let   raf: number;

    const tick = (now: number) => {
      const progress  = Math.min((now - start) / duration, 1);
      const lockCount = Math.floor(progress * ENGLISH.length);

      const result = ENGLISH.split("").map((char, i) => {
        if (char === " ") return " ";
        if (i < lockCount) return char;
        return JP_POOL[Math.floor(Math.random() * JP_POOL.length)];
      }).join("");

      setHeadline(result);
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const onMove = (e: MouseEvent) => {
      const r = container.getBoundingClientRect();
      mouseRef.current = {
        x: (e.clientX - r.left  - r.width  / 2) / (r.width  / 2),
        y: (e.clientY - r.top   - r.height / 2) / (r.height / 2),
      };
    };
    container.addEventListener("mousemove", onMove);

    const PERIOD   = 35_000;
    const MAX_TILT = 5;
    let   last     = performance.now();

    // Wheel on window — also hook Lenis if available
    const onWheel = (e: WheelEvent) => {
      scrollVRef.current += e.deltaY * 0.00028;
    };
    window.addEventListener("wheel", onWheel, { passive: true });

    // Tap Lenis scroll events as a fallback
    const lenisUnsub = (() => {
      const lenis = (window as any).__lenis;
      if (!lenis) return () => {};
      const handler = ({ velocity }: { velocity: number }) => {
        scrollVRef.current += velocity * 0.012;
      };
      lenis.on("scroll", handler);
      return () => lenis.off("scroll", handler);
    })();

    // Auto-open Acquisition after 5s of no interaction
    let idleTimer = setTimeout(() => {
      router.push("/playbook/acquisition");
    }, 5000);

    const resetIdle = () => {
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        router.push("/playbook/acquisition");
      }, 5000);
    };
    container.addEventListener("wheel",     resetIdle, { passive: true });
    container.addEventListener("mousemove", resetIdle, { passive: true });

    const loop = (now: number) => {
      rafRef.current = requestAnimationFrame(loop);
      const dt = Math.min(now - last, 100);
      last = now;

      const isHovered = hoveredRef.current !== null;
      // Base slow rotation + scroll impulse
      angleRef.current += (dt / PERIOD) * Math.PI * 2 * (isHovered ? 0.15 : 1);
      angleRef.current += scrollVRef.current;
      scrollVRef.current *= 0.86; // momentum decay

      tiltRef.current.x += (mouseRef.current.y * MAX_TILT - tiltRef.current.x) * 0.04;
      tiltRef.current.y += (-mouseRef.current.x * MAX_TILT - tiltRef.current.y) * 0.04;

      if (orbitRef.current) {
        orbitRef.current.style.transform =
          `perspective(1400px) rotateX(${tiltRef.current.x.toFixed(3)}deg) rotateY(${tiltRef.current.y.toFixed(3)}deg)`;
      }

      const vw     = window.innerWidth;
      const radius = vw >= 1024 ? 360 : vw >= 640 ? 260 : 0;

      CARDS.forEach((card, i) => {
        const el = document.getElementById(`pb-card-${card.id}`);
        if (!el || radius === 0) return;

        const angle   = angleRef.current + card.offset;
        const float   = Math.sin(now * 0.00068 + i * 1.57) * 8;
        const breathe = 1 + Math.sin(now * 0.00042 + i * 2.09) * 0.005;

        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius * 0.56;

        const isThis  = hoveredRef.current === card.id;
        const anyHov  = hoveredRef.current !== null;
        const scale   = isThis ? 1.06 : anyHov ? breathe * 0.96 : breathe;
        const opacity = anyHov && !isThis ? 0.42 : 1;

        el.style.transform =
          `translate(${x.toFixed(1)}px, ${(y + float).toFixed(1)}px) ` +
          `scale(${scale.toFixed(4)}) ` +
          `rotateX(${card.rx}deg) rotateY(${card.ry}deg)`;
        el.style.opacity = String(opacity);
      });
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafRef.current);
      container.removeEventListener("mousemove", onMove);
      window.removeEventListener("wheel", onWheel);
      lenisUnsub();
      clearTimeout(idleTimer);
      container.removeEventListener("wheel",     resetIdle);
      container.removeEventListener("mousemove", resetIdle);
    };
  }, []);

  return (
    <>
      <style>{`
        .pb-hero {
          position: relative;
          width: 100vw;
          height: 100svh;
          background: #0a0a0a;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .pb-centre {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          text-align: center;
          z-index: 10;
          pointer-events: none;
          width: min(600px, 80vw);
        }
        .pb-headline {
          font-family: 'DM Sans', sans-serif;
          font-size: clamp(1.18rem, 2vw, 1.72rem);
          font-weight: 500;
          line-height: 1.5;
          letter-spacing: -0.02em;
          color: rgba(255,255,255,0.88);
          margin: 0;
        }

        .pb-orbit {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          transform-style: preserve-3d;
          will-change: transform;
        }

        /* Landscape rectangle card — 300 × 170px */
        .pb-card {
          position: absolute;
          width: 300px;
          height: 170px;
          top: -85px;
          left: -150px;
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.10);
          background: #141414;
          box-shadow:
            0 24px 48px rgba(0,0,0,0.8),
            0 4px 12px rgba(0,0,0,0.55),
            inset 0 1px 0 rgba(255,255,255,0.06);
          overflow: hidden;
          cursor: pointer;
          will-change: transform, opacity;
          transition: box-shadow 0.45s ease, opacity 0.35s ease;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 20px 22px;
        }
        .pb-card:hover {
          box-shadow:
            0 36px 72px rgba(0,0,0,0.9),
            0 8px 24px rgba(0,0,0,0.65),
            inset 0 1px 0 rgba(255,255,255,0.09);
        }

        /* Thin top accent line per card */
        .pb-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg,
            transparent,
            rgba(255,255,255,0.18) 40%,
            rgba(255,255,255,0.18) 60%,
            transparent);
        }

        .pb-card-chapter {
          display: block;
          font-family: 'DM Sans', sans-serif;
          font-size: 9px;
          font-weight: 400;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.25);
          margin-bottom: 10px;
        }
        .pb-card-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 1.75rem;
          font-weight: 400;
          font-style: italic;
          line-height: 1;
          letter-spacing: -0.01em;
          color: rgba(255,255,255,0.90);
          margin: 0 0 7px;
        }
        .pb-card-subtitle {
          font-family: 'DM Sans', sans-serif;
          font-size: 9px;
          font-weight: 300;
          letter-spacing: 0.06em;
          color: rgba(255,255,255,0.32);
          margin: 0;
          line-height: 1.5;
        }

        /* Mobile */
        @media (max-width: 639px) {
          .pb-hero { height: auto; min-height: 100svh; flex-direction: column; padding: 100px 24px 60px; gap: 40px; }
          .pb-centre { position: relative; top: unset; left: unset; transform: none; }
          .pb-orbit  { position: relative; top: unset; left: unset; width: 100%; height: auto;
                       display: flex; flex-direction: column; align-items: center; gap: 16px;
                       transform: none !important; }
          .pb-card   { position: relative; top: unset; left: unset; width: min(300px, 90vw);
                       transform: none !important; opacity: 1 !important; }
        }
        @media (min-width: 640px) and (max-width: 1023px) {
          .pb-card { width: 240px; height: 138px; top: -69px; left: -120px; }
          .pb-card-title { font-size: 1.45rem; }
        }
      `}</style>

      <section className="pb-hero" ref={containerRef} data-dark>
        <div className="pb-centre">
          <h1 className="pb-headline">{headline}</h1>
        </div>

        <div className="pb-orbit" ref={orbitRef}>
          {CARDS.map((card) => (
            <div
              key={card.id}
              id={`pb-card-${card.id}`}
              className="pb-card"
              onMouseEnter={() => setHovered(card.id)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => router.push(`/playbook/${card.id}`)}
            >
              <span className="pb-card-chapter">Chapter {card.chapter}</span>
              <h3 className="pb-card-title">{card.title}</h3>
              <p className="pb-card-subtitle">{card.subtitle}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
