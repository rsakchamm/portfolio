"use client";
import { useEffect, useRef } from "react";

export default function FooterContact() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.opacity    = "0";
    el.style.transform  = "translateY(20px)";
    el.style.transition = "opacity 1.1s cubic-bezier(0.16,1,0.3,1), transform 1.1s cubic-bezier(0.16,1,0.3,1)";
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.style.opacity = "1"; el.style.transform = "translateY(0)"; obs.disconnect(); } },
      { threshold: 0.06 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <style>{`
        .fc-section {
          background: #ffffff;
          padding:    clamp(72px,12vh,148px) clamp(24px,6vw,80px) clamp(72px,10vh,120px);
        }
        .fc-line {
          font-family:    'DM Sans', sans-serif;
          font-size:      clamp(36px, 6vw, 90px);
          font-weight:    300;
          line-height:    1.06;
          letter-spacing: -0.03em;
          color:          #0a0a0a;
          margin:         0;
          display:        block;
        }
        .fc-email {
          color:           #0a0a0a;
          text-decoration: none;
          transition:      opacity 0.3s;
        }
        .fc-email:hover { opacity: 0.38; }

        @media (max-width: 768px) {
          .fc-line { font-size: clamp(28px, 8vw, 52px); letter-spacing: -0.02em; }
        }
        @media (max-width: 480px) {
          .fc-section { padding: 48px 20px 48px; }
          .fc-line { font-size: clamp(22px, 7vw, 38px); }
        }
      `}</style>

      <section className="fc-section" ref={ref}>
        <span className="fc-line">Got a project in mind?</span>
        <span className="fc-line">Let&rsquo;s discuss.</span>
        <span className="fc-line">
          <a href="mailto:rsakchamm@gmail.com" className="fc-email">
            rsakchamm@gmail.com
          </a>
        </span>

      </section>
    </>
  );
}
