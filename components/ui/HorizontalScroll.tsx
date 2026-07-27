"use client";
import { useEffect, useRef, ReactNode } from "react";

interface Props { sections: ReactNode[]; }

// vh of scroll consumed per panel slide (determines how "slow" the drag feels)
const VH_PER_PANEL = 200;

export default function HorizontalScroll({ sections }: Props) {
  const spacerRef  = useRef<HTMLDivElement>(null);
  const panelRefs  = useRef<(HTMLDivElement | null)[]>([]);
  const gsapCtxRef = useRef<any>(null);
  const n = sections.length;

  useEffect(() => {
    if (!spacerRef.current || !n) return;

    let killed = false;
    let lenisOff: (() => void) | null = null;

    (async () => {
      const { gsap }          = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (killed) return;

      gsap.registerPlugin(ScrollTrigger);

      // ── Wire Lenis → ScrollTrigger so pinning stays in sync ───
      const lenis = (window as any).__lenis;
      if (lenis) {
        const fn = () => ScrollTrigger.update();
        lenis.on("scroll", fn);
        lenisOff = () => lenis.off("scroll", fn);
      }

      const panels = panelRefs.current.filter(Boolean) as HTMLDivElement[];

      gsapCtxRef.current = gsap.context(() => {
        // All panels start fully off-screen right
        panels.forEach(p => gsap.set(p, { xPercent: 100 }));

        // ── Single pinned timeline for all panel transitions ────
        //
        // Spacer height = n × VH_PER_PANEL + 100 vh.
        // Pin range  = (bottom − top) − 100vh = n × VH_PER_PANEL vh.
        // Each panel gets VH_PER_PANEL vh of scroll (duration:1 per panel).
        //
        // While pinned the viewport is completely frozen — no vertical movement.
        // Scroll input is converted 1:1 (via Lenis's easing) into translateX.
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger:       spacerRef.current,
            start:         "top top",
            end:           "bottom bottom",
            pin:           true,
            anticipatePin: 1,
            scrub:         true,   // pure 1:1, Lenis provides the premium easing
          },
        });

        // Panels animate sequentially: each takes one "slot" in the timeline
        panels.forEach((panel, i) => {
          tl.to(panel, { xPercent: 0, ease: "none", duration: 1 }, i);
        });
      });

      ScrollTrigger.refresh();
    })();

    return () => {
      killed = true;
      lenisOff?.();
      gsapCtxRef.current?.revert();
      gsapCtxRef.current = null;
    };
  }, [n]);

  return (
    /*
     * Spacer: lives in normal flow and gives the page its scroll height.
     * Height = n × VH_PER_PANEL + 100 vh so that the pin range equals
     * exactly n × VH_PER_PANEL vh (the +100 is the initial viewport height
     * that ScrollTrigger subtracts when computing start→end distance).
     */
    <div
      ref={spacerRef}
      style={{ height: `${n * VH_PER_PANEL + 100}vh` }}
    >
      {sections.map((s, i) => (
        <div
          key={i}
          ref={el => { panelRefs.current[i] = el; }}
          style={{
            position:   "fixed",
            top: 0, left: 0,
            width:      "100vw",
            height:     "100svh",
            zIndex:     20 + i,
            transform:  "translateX(100vw)", // CSS fallback before GSAP init
            willChange: "transform",
          }}
        >
          {s}
        </div>
      ))}
    </div>
  );
}
