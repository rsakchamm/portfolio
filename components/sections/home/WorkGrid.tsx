"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

const dispatch = (name: string) =>
  typeof window !== "undefined" && window.dispatchEvent(new Event(name));

type Frame = {
  type:     "portrait" | "square" | "color";
  src?:     string;
  bg?:      string;
  pos?:     string;
  pad?:     string;
  label?:   string;
  ms:       number;
  project:  string;
};

const p  = (n: number) => `/work/zara/${n}.png`;
const hm = (n: number) => `/work/hm/${n}.png`;

const SEQUENCE: Frame[] = [
  { type: "portrait", src: p(1),  ms: 280, project: "Zara" },
  { type: "square",   src: p(1),  pos: "center 8%",  ms: 110, project: "Zara" },
  { type: "portrait", src: p(3),  ms: 150, project: "Zara" },
  { type: "square",   src: p(3),  pos: "center 10%", ms: 110, project: "Zara" },
  { type: "portrait", src: p(9),  ms: 170, project: "Zara" },
  { type: "square",   src: p(11), pos: "center 25%", ms: 120, project: "Zara" },
  { type: "portrait", src: p(12), ms: 190, project: "Zara" },
  { type: "square",   src: p(12), pos: "center 12%", ms: 120, project: "Zara" },
  { type: "color",    bg: "#F0E8DF", ms: 70, project: "Zara" },
  { type: "portrait", src: p(2),  ms: 140, project: "Zara" },
  { type: "portrait", src: p(5),  ms: 190, project: "Zara" },
  { type: "square",   src: p(5),  pos: "center 8%", ms: 110, project: "Zara" },
  { type: "color",    bg: "#0A0A0A", ms: 70, project: "Zara" },
  { type: "portrait", src: p(7),  ms: 190, project: "Zara" },
  { type: "portrait", src: p(10), ms: 170, project: "Zara" },
  { type: "portrait", src: p(6),  ms: 140, project: "Zara" },
  { type: "portrait", src: hm(8), ms: 240, project: "H&M" },
  { type: "portrait", src: hm(3), ms: 170, project: "H&M" },
  { type: "square",   src: hm(3), pos: "center 12%", ms: 120, project: "H&M" },
  { type: "portrait", src: hm(7), ms: 170, project: "H&M" },
  { type: "portrait", src: hm(1), ms: 170, project: "H&M" },
  { type: "square",   src: hm(7), pos: "center 12%", ms: 110, project: "H&M" },
  { type: "color",    bg: "#0A0A0A", ms: 70, project: "H&M" },
  { type: "portrait", src: hm(9), ms: 170, project: "H&M" },
  { type: "portrait", src: hm(4), ms: 150, project: "H&M" },
  { type: "portrait", src: hm(6), ms: 160, project: "H&M" },
  { type: "square",   src: hm(9), pos: "center 12%", ms: 110, project: "H&M" },
  { type: "portrait", src: hm(2), ms: 150, project: "H&M" },
  { type: "color",    bg: "#F2EDE6", ms: 70, project: "H&M" },
  { type: "portrait", src: hm(5), ms: 150, project: "H&M" },
  { type: "portrait", src: hm(8), ms: 160, project: "H&M" },
  { type: "color",    bg: "#0A0A0A", label: "SS25", ms: 320, project: "H&M" },
];

export default function WorkGrid() {
  const router     = useRouter();
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const idxRef     = useRef(0);
  const [idx, setIdx] = useState(0);

  // ── Preload all images ────────────────────────────────────────
  useEffect(() => {
    const srcs = new Set(SEQUENCE.flatMap(f => f.src ? [f.src] : []));
    srcs.forEach(src => { const img = new Image(); img.src = src; });
  }, []);

  // ── Auto-play loop ────────────────────────────────────────────
  useEffect(() => {
    const advance = () => {
      const next = (idxRef.current + 1) % SEQUENCE.length;
      idxRef.current = next;
      setIdx(next);
      timeoutRef.current = setTimeout(advance, SEQUENCE[next].ms);
    };
    timeoutRef.current = setTimeout(advance, SEQUENCE[0].ms);
    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
  }, []);

  const frame = SEQUENCE[idx];

  return (
    <>
      <style>{`
        .wg-section {
          position:        relative;
          min-height:      100svh;
          background:      #ffffff;
          display:         flex;
          align-items:     center;
          justify-content: center;
        }

        /* ── Frame container ── */
        .wg-frame {
          position:    relative;
          width:       clamp(200px, 24vw, 400px);
          aspect-ratio: 4 / 5;
          overflow:    hidden;
          cursor:      none;
          background:  #ece8e2;
        }

        /* ── Inner image/color fill ── */
        .wg-fill {
          position: absolute;
          inset:    0;
        }

      `}</style>

      <section className="wg-section">

        {/* Single centered frame */}
        <div
          className="wg-frame"
          onPointerEnter={() => dispatch("cursor:view")}
          onPointerLeave={() => dispatch("cursor:off")}
          onClick={() => { dispatch("cursor:off"); router.push("/work"); }}
          style={{ background: frame.type === "color" ? frame.bg : "#ece8e2" }}
        >

          {frame.type === "portrait" && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={frame.src}
              alt=""
              className="wg-fill"
              style={{
                width: "100%", height: "100%",
                objectFit: "cover",
                objectPosition: frame.pos ?? "center center",
              }}
            />
          )}

          {frame.type === "square" && (
            <div className="wg-fill" style={{
              display: "flex", alignItems: "center", justifyContent: "center",
              background: "#f4f0eb",
              padding: frame.pad ?? "9%",
            }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={frame.src}
                alt=""
                style={{
                  width: "100%", aspectRatio: "1 / 1",
                  objectFit: "cover",
                  objectPosition: frame.pos ?? "center 20%",
                }}
              />
            </div>
          )}

          {frame.type === "color" && frame.label && (
            <div className="wg-fill" style={{
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <span style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "11px",
                fontWeight: 300,
                letterSpacing: "0.32em",
                textTransform: "uppercase",
                color: frame.bg === "#0A0A0A"
                  ? "rgba(255,255,255,0.5)"
                  : "rgba(10,10,10,0.35)",
              }}>{frame.label}</span>
            </div>
          )}

        </div>

      </section>
    </>
  );
}
