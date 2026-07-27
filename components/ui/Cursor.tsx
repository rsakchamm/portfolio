"use client";
import { useEffect, useRef, useState } from "react";

type CursorMode = "normal" | "discover" | "view";

export default function Cursor() {
  const blobRef  = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<CursorMode>("normal");

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const blob  = blobRef.current!;
    const label = labelRef.current!;
    let mx = 0, my = 0, bx = 0, by = 0, raf = 0;

    const move = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (bx === 0 && by === 0) {
        bx = mx; by = my;
        blob.style.opacity  = "1";
        label.style.opacity = "1";
      }
    };

    const tick = () => {
      bx += (mx - bx) * 0.12;
      by += (my - by) * 0.12;
      blob.style.left  = bx + "px";
      blob.style.top   = by + "px";
      label.style.left = bx + "px";
      label.style.top  = by + "px";
      raf = requestAnimationFrame(tick);
    };

    const onDiscover  = () => setMode("discover");
    const onView      = () => setMode("view");
    const onNormal    = () => setMode("normal");

    window.addEventListener("mousemove",   move);
    window.addEventListener("cursor:on",   onDiscover as EventListener);
    window.addEventListener("cursor:view", onView     as EventListener);
    window.addEventListener("cursor:off",  onNormal   as EventListener);
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove",   move);
      window.removeEventListener("cursor:on",   onDiscover as EventListener);
      window.removeEventListener("cursor:view", onView     as EventListener);
      window.removeEventListener("cursor:off",  onNormal   as EventListener);
      cancelAnimationFrame(raf);
    };
  }, []);

  const expanded = mode !== "normal";

  return (
    <>
      <style>{`
        @media (pointer: fine) { *, *::before, *::after { cursor: none !important; } }

        .c-blob {
          position: fixed; border-radius: 50%;
          background: #ffffff;
          pointer-events: none; z-index: 9997;
          transform: translate(-50%, -50%);
          mix-blend-mode: difference;
          width: 8px; height: 8px;
          opacity: 0;
          transition:
            width  0.55s cubic-bezier(0.16,1,0.3,1),
            height 0.55s cubic-bezier(0.16,1,0.3,1),
            opacity 0.3s;
        }
        .c-blob.on { width: 130px; height: 130px; }

        .c-label {
          position: fixed; width: 130px; height: 130px;
          display: flex; align-items: center; justify-content: center;
          pointer-events: none; z-index: 9999;
          transform: translate(-50%, -50%);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .c-label span {
          font-family: 'DM Sans', sans-serif;
          font-size: 10px; font-weight: 500;
          letter-spacing: 0.16em; text-transform: uppercase;
          color: #ffffff;
          opacity: 0;
          transition: opacity 0.25s 0.18s;
          position: absolute;
        }
        .c-label.on span { opacity: 1; }
        /* Only show the span matching current mode */
        .c-label .c-discover { display: none; }
        .c-label .c-view     { display: none; }
        .c-label.discover .c-discover { display: block; }
        .c-label.view     .c-view     { display: block; }
      `}</style>

      <div ref={blobRef}  className={`c-blob${expanded ? " on" : ""}`} />
      <div ref={labelRef} className={`c-label${expanded ? " on" : ""} ${mode}`}>
        <span className="c-discover">Discover</span>
        <span className="c-view">View</span>
      </div>
    </>
  );
}
