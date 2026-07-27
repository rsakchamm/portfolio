export default function ContactCalendly() {
  return (
    <>
      <style>{`
        .cc-section {
          background: #ffffff;
          padding: clamp(80px, 12vh, 140px) clamp(20px, 5vw, 80px) 0;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .cc-headline {
          font-family: 'DM Sans', sans-serif;
          font-size: clamp(38px, 6vw, 96px);
          font-weight: 700;
          letter-spacing: -0.04em;
          line-height: 1;
          color: #0a0a0a;
          margin: 0 0 clamp(48px, 7vh, 96px);
          text-align: center;
        }
        .cc-headline em {
          font-family: 'Playfair Display', Georgia, serif;
          font-style: italic;
          font-weight: 400;
        }
        .cc-frame {
          width: 100%;
          max-width: 1100px;
          height: 750px;
          border: none;
          background: transparent;
        }
        @media (max-width: 768px) {
          .cc-headline { margin-bottom: clamp(32px, 5vh, 56px); }
          .cc-frame    { height: 600px; }
        }
        @media (max-width: 480px) {
          .cc-section  { padding: 48px 0 0; }
          .cc-frame    { height: 520px; }
        }
      `}</style>

      <section className="cc-section">
        <h2 className="cc-headline">
          Let&rsquo;s <em>talk.</em>
        </h2>

        <iframe
          className="cc-frame"
          src="https://calendly.com/rsakchamm/30min?hide_gdpr_banner=1&background_color=ffffff&text_color=0a0a0a&primary_color=7b2fbe"
          title="Book a call with Sakcham Raj"
        />
      </section>
    </>
  );
}
