"use client";
import { useEffect, useRef } from "react";

const PILLARS = ["Acquisition", "Conversion", "Retention", "Scaling"];

const QUOTE =
  "\u201cHere\u2019s to the crazy ones. The misfits. The rebels. The troublemakers. " +
  "The round pegs in the square holes. The ones who see things differently \u2014 " +
  "they\u2019re not fond of rules, and they have no respect for the status quo. " +
  "You can quote them, disagree with them, glorify or vilify them, but the only " +
  "thing you can\u2019t do is ignore them. Because they change things.\u201d";

const BASE: React.CSSProperties = {
  fontFamily: "'DM Sans', sans-serif",
  fontSize:   "13px",
  fontWeight: 300,
  lineHeight: 1.75,
  color:      "#0a0a0a",
};

export default function Editorial() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("ed-in");
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        .ed-section {
          background:      #ffffff;
          min-height:      80svh;
          display:         flex;
          flex-direction:  column;
          justify-content: center;
          padding:         clamp(60px, 8vh, 100px) clamp(20px, 4vw, 72px);
        }

        .ed-inner {
          opacity:    0;
          transform:  translateY(14px);
          transition:
            opacity   1s cubic-bezier(0.16,1,0.3,1) 0.1s,
            transform 1s cubic-bezier(0.16,1,0.3,1) 0.1s;
        }
        .ed-in .ed-inner { opacity: 1; transform: translateY(0); }

        .ed-row {
          display:               grid;
          grid-template-columns: 20% 28% 1fr;
          align-items:           start;
          gap:                   0 3vw;
        }

        .ed-title {
          margin: 0;
        }

        .ed-year {
          /* sits in its grid column, left-aligned */
        }

        .ed-right {
          display:        flex;
          flex-direction: column;
        }

        .ed-pillars {
          display:        flex;
          flex-direction: column;
          gap:            0;
          margin:         0;
          padding:        0;
          list-style:     none;
        }
        .ed-pillars li { margin: 0; padding: 0; }

        .ed-quote {
          margin-top:  4.5em;
          max-width:   520px;
          font-style:  italic;
        }

        @media (max-width: 700px) {
          .ed-row         { flex-direction: column; gap: 32px; }
          .ed-year        { margin-left: 0; }
          .ed-right       { margin-left: 0; }
          .ed-quote       { max-width: 100%; }
          .ed-title       { white-space: normal; }
        }
      `}</style>

      <section className="ed-section" ref={ref}>
        <div className="ed-inner">
          <div className="ed-row">

            <h2 className="ed-title" style={BASE}>Freelance Marketer</h2>

            <span className="ed-year" style={BASE}>2026</span>

            <div className="ed-right">
              <ul className="ed-pillars">
                {PILLARS.map(p => (
                  <li key={p} style={BASE}>{p}</li>
                ))}
              </ul>

              <p className="ed-quote" style={{ ...BASE, fontStyle: "italic" }}>
                {QUOTE}
              </p>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
