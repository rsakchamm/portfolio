"use client";
import { useEffect, useRef, useState } from "react";

// "SAKCHAM RAJ" transliterated / translated across many scripts
const LANGS = [
  "SAKCHAM RAJ",
  "サクシャム",
  "萨克沙姆",
  "САКСАМ",
  "ΣΆΚΣΑΜ",
  "삭샴",
  "साक्षम",
  "שאקשאם",
  "ትሪቭ",
  "SAKCHAM RAJ",
  "ᛏᚱᚪᛁᚢᛖ",
  "SAKCHAM",
  "ساكشام",
  "SAKCHAM",
  "삭샴",
  "サクシャム",
  "SAKCHAM RAJ",
  "SAKCHAM RAJ",
  "Саксам",
  "ΣΆΚΣΑΜ",
  "サクシャム",
  "SAKCHAM RAJ",
  "萨克沙姆",
  "САКСАМ",
  "삭샴",
  "SAKCHAM RAJ",
];

export default function LoadingScreen() {
  const [visible, setVisible]   = useState(false);
  const [leaving, setLeaving]   = useState(false);
  const [label, setLabel]       = useState("SAKCHAM RAJ");
  const [count, setCount]       = useState(0);
  const countRef                = useRef(0);

  useEffect(() => {
    setVisible(true);

    // ── Language cycling ──────────────────────────────────────
    let li = 0;
    let speed = 70;
    let cycleTimer: ReturnType<typeof setTimeout>;

    const cycle = () => {
      li++;
      // Slow down near the end, lock on SAKCHAM RAJ
      if (li >= LANGS.length - 3) {
        speed = 160;
      }
      if (li >= LANGS.length) {
        setLabel("SAKCHAM RAJ");
        return;
      }
      setLabel(LANGS[li]);
      cycleTimer = setTimeout(cycle, speed + Math.random() * 40);
    };
    cycleTimer = setTimeout(cycle, speed);

    // ── Counter 0 → 100 ───────────────────────────────────────
    const DURATION = 2600; // ms
    const start = performance.now();
    let raf: number;
    const tick = (now: number) => {
      const t = Math.min((now - start) / DURATION, 1);
      // ease-out quad
      const eased = 1 - (1 - t) * (1 - t);
      const v = Math.round(eased * 100);
      if (v !== countRef.current) {
        countRef.current = v;
        setCount(v);
      }
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    // ── Exit ──────────────────────────────────────────────────
    const exitTimer   = setTimeout(() => setLeaving(true), 2900);
    const removeTimer = setTimeout(() => setVisible(false), 3700);

    return () => {
      clearTimeout(cycleTimer);
      clearTimeout(exitTimer);
      clearTimeout(removeTimer);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!visible) return null;

  return (
    <>
      <style>{`
        .ls-wrap {
          position: fixed;
          inset: 0;
          z-index: 99999;
          background: #0a0a0a;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 36px;
          opacity: 1;
          transition: opacity 0.8s cubic-bezier(0.16,1,0.3,1);
          pointer-events: all;
        }
        .ls-wrap.out {
          opacity: 0;
          pointer-events: none;
        }
        .ls-word {
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          font-weight: 400;
          letter-spacing: 0.12em;
          color: rgba(255,255,255,0.7);
          line-height: 1;
          min-width: 6ch;
          text-align: center;
          transition: font-family 0.05s;
        }
        .ls-bar-track {
          width: clamp(160px, 22vw, 280px);
          height: 1px;
          background: rgba(255,255,255,0.1);
          position: relative;
          overflow: hidden;
        }
        .ls-bar-fill {
          position: absolute;
          left: 0; top: 0; bottom: 0;
          background: #7B2FBE;
          transition: width 0.06s linear;
        }
        .ls-count {
          font-family: 'DM Sans', sans-serif;
          font-size: 11px;
          font-weight: 400;
          letter-spacing: 0.12em;
          color: rgba(255,255,255,0.28);
          min-width: 3ch;
          text-align: right;
          font-variant-numeric: tabular-nums;
        }
      `}</style>

      <div className={`ls-wrap${leaving ? " out" : ""}`}>
        <span className="ls-word">{label}</span>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "10px" }}>
          <div className="ls-bar-track">
            <div className="ls-bar-fill" style={{ width: `${count}%` }} />
          </div>
          <span className="ls-count">{count}</span>
        </div>
      </div>
    </>
  );
}
