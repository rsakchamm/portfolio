"use client";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

const dispatch = (name: string) =>
  typeof window !== "undefined" && window.dispatchEvent(new Event(name));

// Words that get the hero morph + Discover cursor + /playbook link
const MAGIC = new Set(["acquisition", "conversion", "retention", "scaling"]);

const clean = (w: string) => w.toLowerCase().replace(/[^a-z]/g, "");

const HEADLINE =
  "After years of shaping different brands & businesses, I've expanded my playground: from acquisition design to conversion channels, all the way to retention and scaling businesses which brings revenue to life.";

/* ── Morphing special word ─────────────────────────────────── */
function MagicWord({ word, delay, router }: {
  word: string;
  delay: number;
  router: ReturnType<typeof useRouter>;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  const enter = () => {
    dispatch("cursor:on");
    const el = ref.current;
    if (!el) return;
    el.style.fontFamily    = "'DM Sans', sans-serif";
    el.style.fontStyle     = "normal";
    el.style.fontWeight    = "700";
    el.style.transform     = "translateY(-4px)";
    el.style.letterSpacing = "-0.04em";
  };

  const leave = () => {
    dispatch("cursor:off");
    const el = ref.current;
    if (!el) return;
    el.style.fontFamily    = "'Playfair Display', Georgia, serif";
    el.style.fontStyle     = "italic";
    el.style.fontWeight    = "400";
    el.style.transform     = "translateY(0)";
    el.style.letterSpacing = "inherit";
  };

  return (
    <span
      ref={ref}
      onPointerEnter={enter}
      onPointerLeave={leave}
      onClick={() => { dispatch("cursor:off"); router.push("/contact"); }}
      className="pl-word pl-magic"
      style={{
        "--d": `${delay}s`,
        display: "inline-block",
        cursor: "none",
        transition:
          "font-style 0.26s cubic-bezier(0.16,1,0.3,1)," +
          "font-weight 0.26s cubic-bezier(0.16,1,0.3,1)," +
          "transform 0.32s cubic-bezier(0.16,1,0.3,1)," +
          "letter-spacing 0.26s cubic-bezier(0.16,1,0.3,1)",
      } as React.CSSProperties}
    >
      {word}{"\u00A0"}
    </span>
  );
}

/* ── Section ───────────────────────────────────────────────── */
export default function Pillars() {
  const sectionRef = useRef<HTMLElement>(null);
  const router = useRouter();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("revealed");
          observer.disconnect();
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -120px 0px" }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const words = HEADLINE.split(" ");

  return (
    <>
      <style>{`
        .pl-section {
          background: #ffffff;
          padding: clamp(60px, 8vh, 100px) clamp(20px, 5vw, 80px);
        }
        .pl-word {
          display: inline-block;
          opacity: 0;
          transform: translateY(20px);
          transition:
            opacity  0.7s cubic-bezier(0.16,1,0.3,1),
            transform 0.7s cubic-bezier(0.16,1,0.3,1);
        }
        .pl-section.revealed .pl-word {
          opacity: 1;
          transform: translateY(0);
          transition-delay: var(--d);
        }
        .pl-headline {
          font-family: 'DM Sans', sans-serif;
          font-size: clamp(26px, 4.2vw, 66px);
          font-weight: 700;
          letter-spacing: -0.04em;
          line-height: 1.15;
          color: #0a0a0a;
          margin: 0;
          word-spacing: 0.12em;
        }
        /* Magic words — naturally italic, morph to normal on hover */
        .pl-magic {
          font-family: 'Playfair Display', Georgia, serif;
          font-style: italic;
          font-weight: 400;
          color: #0a0a0a;
        }
      `}</style>

      <section className="pl-section" ref={sectionRef}>
        <p className="pl-headline">
          {words.map((word, i) => {
            const delay = i * 0.038;
            if (MAGIC.has(clean(word))) {
              return (
                <MagicWord key={i} word={word} delay={delay} router={router} />
              );
            }
            return (
              <span
                key={i}
                className="pl-word"
                style={{ "--d": `${delay}s` } as React.CSSProperties}
              >
                {word}{i < words.length - 1 ? "\u00A0" : ""}
              </span>
            );
          })}
        </p>
      </section>
    </>
  );
}
