import Nav           from "@/components/layout/Nav";
import FounderImage  from "@/components/ui/FounderImage";
import Pillars       from "@/components/sections/home/Pillars";
import Editorial     from "@/components/sections/home/Editorial";
import Results       from "@/components/sections/home/Results";
import Testimonials  from "@/components/sections/home/Testimonials";
import Collage       from "@/components/sections/home/Collage";
import Gallery       from "@/components/sections/home/Gallery";
import FooterContact from "@/components/sections/home/FooterContact";


export default function AboutPage() {
  return (
    <>
      <style>{`
        /* ── Hero ── */
        .ab-hero {
          background: #ffffff;
          padding: calc(52px + clamp(48px,8vh,96px)) clamp(14px,1vw,20px) clamp(80px,14vh,160px);
        }
        .ab-split-jp {
          position: absolute;
          top: clamp(80px, 13vh, 140px);
          right: calc(33% + 20px);
          writing-mode: vertical-rl;
          text-orientation: upright;
          font-family: system-ui, 'Hiragino Sans', sans-serif;
          font-size: 20px;
          font-weight: 400;
          letter-spacing: 0.14em;
          color: #7B2FBE;
          line-height: 1;
          pointer-events: none;
        }
        .ab-hero h1 {
          font-family: 'DM Sans', sans-serif;
          font-size: clamp(26px, 3.6vw, 52px);
          font-weight: 700;
          line-height: 1.1;
          letter-spacing: -0.025em;
          color: #0a0a0a;
          margin: 0;
        }
        .ab-hero h1 em {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-style: italic;
          font-weight: 300;
        }

        /* ── Split ── */
        .ab-split {
          position: relative;
          display: flex;
          height: 100svh;
          background: #ffffff;
        }

        /* LEFT — 67%, text block at ~35% down, max-width column */
        .ab-left {
          flex: 0 0 67%;
          background: #ffffff;
          padding-top: 44vh;
          padding-left: clamp(14px, 42vw, 580px);
        }
        .ab-left-col {
          max-width: 340px;
        }

        /* Roles */
        .ab-roles { display: flex; flex-direction: column; }
        .ab-role   { margin-bottom: 18px; }
        .ab-role:last-child { margin-bottom: 0; }

        .ab-role-title {
          display: block;
          font-family: 'DM Sans', sans-serif;
          font-size: 12px;
          font-weight: 500;
          line-height: 1.4;
          letter-spacing: 0.01em;
          color: #0a0a0a;
          margin-bottom: 2px;
        }
        .ab-role-period {
          display: block;
          font-family: 'DM Sans', sans-serif;
          font-size: 12px;
          font-weight: 400;
          line-height: 1.4;
          letter-spacing: 0.01em;
          color: #0a0a0a;
        }

        /* RIGHT — 33%, image cropped top & bottom with equal white space */
        .ab-right {
          flex: 0 0 33%;
          display: flex;
          flex-direction: column;
          padding: clamp(80px, 13vh, 140px) 0;
        }
        .ab-right-img {
          flex: 1;
          min-height: 0;
          border-left: 1px solid #efefef;
          overflow: hidden;
        }
        .ab-right img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center top;
          filter: none;
          display: block;
        }

        @media (max-width: 768px) {
          .ab-split { flex-direction: column; height: auto; }
          .ab-left  { flex: unset; padding-top: 48px; padding-left: clamp(20px, 6vw, 48px); }
          .ab-right { flex: unset; height: 80svh; border-left: none; border-top: none; }
          .ab-right-img { border-left: none; }
          .ab-split-jp { right: 20px; top: 12px; }
          .ab-info-label { font-size: clamp(16px, 4.5vw, 22px); min-width: 90px; }
          .ab-info-body  { margin-left: clamp(16px, 5vw, 48px); }
          .ab-hero h1    { font-size: clamp(22px, 5vw, 40px); }
          .ab-stmt-h2    { font-size: clamp(18px, 4vw, 30px); }
        }
        @media (max-width: 480px) {
          .ab-info-row { padding-left: 20px; padding-right: 20px; flex-direction: column; gap: 10px; }
          .ab-info-body { margin-left: 0; max-width: 100%; }
          .ab-stmt { padding-left: 20px; padding-right: 20px; }
          .ab-hero { padding-left: 20px; padding-right: 20px; }
        }

        /* ── Statement ── */
        .ab-stmt {
          background: #ffffff;
          padding: clamp(8px, 1.5vh, 16px) clamp(20px, 3vw, 56px) clamp(48px, 7vh, 80px) clamp(14px, 42vw, 580px);
        }
        .ab-stmt-h2 {
          font-family: 'DM Sans', sans-serif;
          font-size: clamp(22px, 2.6vw, 38px);
          font-weight: 700;
          line-height: 1.15;
          letter-spacing: -0.02em;
          color: #0a0a0a;
          margin: 0;
        }
        .ab-stmt-h2 em {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-style: italic;
          font-weight: 300;
        }

        /* ── Info rows ── */
        .ab-info-row {
          background: #ffffff;
          display: flex;
          align-items: flex-start;
          padding: clamp(8px, 1.5vh, 20px) clamp(20px, 3vw, 56px) clamp(8px, 1.5vh, 20px) clamp(14px, 42vw, 580px);
        }
        .ab-info-label {
          font-family: 'DM Sans', sans-serif;
          font-size: clamp(18px, 1.8vw, 28px);
          font-weight: 500;
          letter-spacing: -0.01em;
          color: #0a0a0a;
          white-space: nowrap;
          flex-shrink: 0;
          min-width: 130px;
        }
        .ab-info-body {
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          font-weight: 300;
          line-height: 1.7;
          letter-spacing: 0.01em;
          color: #0a0a0a;
          max-width: 520px;
          margin-left: clamp(120px, 16vw, 260px);
          text-align: left;
        }
        .ab-info-body p { margin: 0 0 12px; }
        .ab-info-body p:last-child { margin-bottom: 0; }

        @media (max-width: 768px) {
          .ab-stmt { padding-left: clamp(14px, 6vw, 32px); }
          .ab-info-row { flex-direction: column; gap: 12px; padding-left: clamp(14px, 6vw, 32px); }
          .ab-info-body { margin-left: 0; }
        }

        /* ── Creatives grid ── */
        .ab-creatives {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          background: #ffffff;
          padding-top: clamp(48px, 8vh, 96px);
        }
        .ab-creative-img {
          overflow: hidden;
          aspect-ratio: 3/4;
        }
        .ab-creative-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.6s ease;
        }
        .ab-creative-img:hover img { transform: scale(1.04); }

        @media (max-width: 600px) {
          .ab-creatives { grid-template-columns: 1fr; }
        }
      `}</style>

      <Nav />

      {/* Hero headline */}
      <section className="ab-hero">
        <h1>
          From <em>creativity</em> to <em>authenticity</em>, we help brands turn their<br />
          vision into a bespoke digital experience, clear,<br />
          cohesive, and aligned with their values.
        </h1>
      </section>

      {/* Split section */}
      <section className="ab-split">

        {/* Left — timeline */}
        <div className="ab-left">
          <div className="ab-left-col">
            <div className="ab-roles">
              {[
                { title: "Independent Marketer", period: "Apr 2022 – Jul 2025"  },
                { title: "Growth Escalators",    period: "Aug 2025 – Present"   },
                { title: "Freelance Marketer",    period: "Apr 2026 – Present"   },
              ].map((r) => (
                <div key={r.title} className="ab-role">
                  <span className="ab-role-title">{r.title}</span>
                  <span className="ab-role-period">{r.period}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <span className="ab-split-jp">創業者</span>

        {/* Right — image with divider only alongside the image */}
        <div className="ab-right">
          <div className="ab-right-img">
            <FounderImage src="/founder.png" />
          </div>
        </div>

      </section>

      {/* Belief statement */}
      <section className="ab-stmt">
        <h2 className="ab-stmt-h2">
          I believe in the power of <em>clarity</em> and <em>intention</em> — that every brand
          deserves a presence as considered as the work behind it.
        </h2>
      </section>

      {/* Info rows */}
      <section className="ab-info-row">
        <span className="ab-info-label">Who I am</span>
        <div className="ab-info-body">
          <p>Before any of this, I was writing. Essays, poetry, fragments of thoughts. I found myself endlessly drawn to beautiful things, whether they were words, architecture, clothing or the quiet details most people overlook. That fascination eventually became my first published book, but more importantly, it shaped the way I see the world today.</p>
          <p>Business had always interested me just as much. Rather than changing careers, I became obsessed with learning. I wanted to understand how brands grow, why people buy, and what separates businesses that endure from those that disappear. Design was simply one of the skills I picked up along the way. Then came paid media, positioning, conversion, retention and systems thinking. Each discipline became another lens through which I could create value.</p>
          <p>Today, I build revenue systems for ambitious brands. My work sits where strategy, design and growth intersect, combining creative thinking with commercial outcomes. Every project is approached with the same belief that first drew me to writing: the smallest details often create the biggest impact.</p>
        </div>
      </section>

      <section className="ab-info-row">
        <span className="ab-info-label">My vision</span>
        <div className="ab-info-body">
          <p>I've never been interested in creating things that simply look good. I'm interested in creating things that feel inevitable. Experiences where every word, every interaction and every visual decision exists for a reason. When strategy and craft become indistinguishable, trust follows naturally.</p>
          <p>I believe great businesses aren't built through isolated campaigns or beautiful interfaces. They're built through systems. Systems that attract the right people, earn their confidence, remove unnecessary friction and turn first impressions into lasting relationships.</p>
          <p>Every project begins with understanding, not execution. What does the business truly stand for? Why should someone care? What deserves to be remembered? Only then does design become meaningful. The visuals are simply the final expression of a much deeper idea.</p>
        </div>
      </section>

      <section className="ab-info-row">
        <span className="ab-info-label">Outside</span>
        <div className="ab-info-body">
          <p>Outside of work, I'm usually learning something. I read obsessively, write whenever I can, and spend an unreasonable amount of time studying business, psychology and the people who've shaped them. You'll often find me with a notebook full of ideas that may never become anything, but I enjoy exploring them anyway.</p>
          <p>The rest of my time is spent building. Sometimes it's a business, sometimes a product, sometimes just an idea that refuses to leave me alone. I've realised I don't really have hobbies. I just have different ways of making things.</p>
        </div>
      </section>

      {/* Creatives grid */}
      <div className="ab-creatives">
        {[
          { src: "/work/zara/5.png",  bw: false },
          { src: "/work/hm/4.png",    bw: true  },
          { src: "/work/hm/7.png",    bw: false },
        ].map(({ src, bw }) => (
          <div key={src} className="ab-creative-img">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" />
          </div>
        ))}
      </div>

      <Pillars />
      <Editorial />
      <Results />
      <Testimonials />
      <Collage />
      <Gallery />
      <FooterContact />
    </>
  );
}
