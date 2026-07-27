"use client";
import { useEffect, useState } from "react";

const BASE: string[] = [
  ...Array.from({ length: 32 }, (_, i) => `/section/s${String(i + 1).padStart(2, "0")}.png`),
  ...Array.from({ length: 13 }, (_, i) => `/work/zara/${i + 1}.png`),
  ...Array.from({ length: 9  }, (_, i) => `/work/hm/${i + 1}.png`),
];

// Fisher-Yates shuffle
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function ContactHero() {
  const [images] = useState<string[]>(() => shuffle(BASE));
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setIdx(i => (i + 1) % images.length);
    }, 80);
    return () => clearInterval(t);
  }, [images]);

  return (
    <>
      <style>{`
        .ch-hero {
          position: relative;
          width: 100vw;
          height: 100svh;
          background: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        .ch-content-wrap {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 18px;
        }
        .ch-label-en {
          margin: 0;
          font-family: 'DM Sans', sans-serif;
          font-size: clamp(15px, 1.4vw, 22px);
          font-weight: 400;
          letter-spacing: 0.04em;
          color: #0a0a0a;
          align-self: flex-start;
        }
        .ch-label-jp {
          position: absolute;
          top: 0;
          right: 0;
          transform: translateY(-110%);
          margin: 0;
          font-family: 'Hiragino Mincho Pro','Yu Mincho','Noto Serif JP',Georgia,serif;
          font-size: clamp(15px, 1.4vw, 22px);
          font-weight: 400;
          letter-spacing: 0.14em;
          color: #7B2FBE;
          white-space: nowrap;
        }
        .ch-img-wrap {
          position: relative;
          width: clamp(320px, 36vw, 560px);
          aspect-ratio: 4/3;
        }
        .ch-img-wrap img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .ch-side-text {
          position: absolute;
          left: calc(100% + 32px);
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          flex-direction: column;
          gap: 18px;
          align-items: flex-start;
        }
        .ch-side-line {
          font-family: 'DM Sans', sans-serif;
          font-size: 10px;
          font-weight: 300;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(10,10,10,0.38);
          white-space: nowrap;
          line-height: 1;
        }
        .ch-side-line.accent {
          color: rgba(10,10,10,0.65);
          font-weight: 400;
        }
        .ch-side-rule {
          width: 1px;
          height: 40px;
          background: rgba(10,10,10,0.12);
          align-self: center;
        }
        @media (max-width: 860px) {
          .ch-side-text { display: none; }
        }
      `}</style>

      <section className="ch-hero">
        <div className="ch-content-wrap">
          <p className="ch-label-jp">一緒に仕事をしませんか？</p>
          <div className="ch-img-wrap">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={images[idx]} alt="" />
            <div className="ch-side-text">
              <span className="ch-side-line accent">Sakcham Raj</span>
              <div className="ch-side-rule" />
              <span className="ch-side-line">Freelance Marketer</span>
              <span className="ch-side-line">Based in India</span>
              <div className="ch-side-rule" />
              <span className="ch-side-line">Available Globally</span>
            </div>
          </div>
          <p className="ch-label-en">So, You want to work with me?</p>
        </div>
      </section>
    </>
  );
}
