"use client";
import { useEffect, useState } from "react";

const S = (n: number) => `/section/s${String(n).padStart(2, "0")}.png`;

type ImgSlot = { type: "img"; src: number; w: number; bw: boolean };
type VidSlot = { type: "vid"; imgs: number[]; w: number; bw: boolean };
type Slot = ImgSlot | VidSlot;

// 32 images total, none repeated
// Fast-cycle (vid) slots use 4 images each → 3 vid × 4 = 12, remainder 20 static
const ITEMS: Slot[] = [
  { type: "img", src: 1,  w: 420, bw: true  },
  { type: "img", src: 2,  w: 240, bw: false },
  { type: "img", src: 4,  w: 200, bw: true  },
  { type: "vid", imgs: [3,7,11,15],    w: 360, bw: false },
  { type: "img", src: 5,  w: 460, bw: false },
  { type: "img", src: 6,  w: 220, bw: true  },
  { type: "img", src: 8,  w: 280, bw: false },
  { type: "vid", imgs: [12,19,23,27],  w: 260, bw: true  },
  { type: "img", src: 9,  w: 400, bw: true  },
  { type: "img", src: 10, w: 200, bw: false },
  { type: "img", src: 13, w: 340, bw: true  },
  { type: "img", src: 14, w: 240, bw: false },
  { type: "vid", imgs: [20,24,28,31],  w: 440, bw: false },
  { type: "img", src: 16, w: 200, bw: true  },
  { type: "img", src: 17, w: 380, bw: false },
  { type: "img", src: 18, w: 260, bw: true  },
  { type: "img", src: 21, w: 300, bw: false },
  { type: "img", src: 22, w: 220, bw: true  },
  { type: "img", src: 25, w: 420, bw: false },
  { type: "img", src: 26, w: 240, bw: true  },
  { type: "img", src: 29, w: 200, bw: false },
  { type: "img", src: 30, w: 360, bw: true  },
  { type: "img", src: 32, w: 280, bw: false },
];

function FastSlide({ imgs, bw }: { imgs: number[]; bw: boolean }) {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    // Randomise start offset client-side only (after hydration)
    setIdx(Math.floor(Math.random() * imgs.length));
    const t = setInterval(() => setIdx(x => (x + 1) % imgs.length), 170);
    return () => clearInterval(t);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={S(imgs[idx])} alt="" className="gl-img"
      style={{ filter: bw ? "grayscale(1)" : "none" }} />
  );
}

const DOUBLED = [...ITEMS, ...ITEMS];

export default function Gallery() {
  return (
    <>
      <style>{`
        .gl-section {
          background: #ffffff;
          overflow:   hidden;
          padding:    clamp(40px,6vh,72px) 0;
        }
        .gl-track {
          display:  flex;
          gap:      8px;
          width:    max-content;
          animation: gl-scroll 52s linear infinite;
        }
        @keyframes gl-scroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .gl-item {
          flex-shrink: 0;
          overflow:    hidden;
          height:      clamp(200px, 26vw, 340px);
        }
        @media (max-width: 768px) {
          .gl-item { height: clamp(120px, 28vw, 200px); }
        }
        @media (max-width: 480px) {
          .gl-item { height: 130px; }
        }
        .gl-img {
          width:      100%;
          height:     100%;
          object-fit: cover;
          display:    block;
          transform:  translateZ(0);
        }
      `}</style>

      <section className="gl-section">
        <div className="gl-track">
          {DOUBLED.map((item, i) => (
            <div key={i} className="gl-item" style={{ width: item.w }}>
              {item.type === "img" ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={S(item.src)}
                  alt=""
                  className="gl-img"
                  style={{ filter: item.bw ? "grayscale(1)" : "none" }}
                />
              ) : (
                <FastSlide imgs={item.imgs} bw={item.bw} />
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
