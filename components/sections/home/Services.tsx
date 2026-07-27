"use client";

const SERVICES = [
  {
    num: "01",
    name: "Acquisition Design",
    desc: "I engineer the front of your funnel — from the creative that stops the scroll to the page that converts the click.",
    items: ["Ad Creatives & Campaigns", "Landing Page Design", "Funnel Architecture", "Creative Strategy"],
  },
  {
    num: "02",
    name: "Conversion Architecture",
    desc: "Every touchpoint designed to reduce friction and move people from curious to committed.",
    items: ["UX / UI Design", "CRO & Experimentation", "E-Commerce Systems", "Product Design"],
  },
  {
    num: "03",
    name: "Retention Systems",
    desc: "The infrastructure that turns one-time buyers into loyal customers who spend more and stay longer.",
    items: ["Email & Lifecycle Flows", "Customer Journey Design", "Loyalty & Engagement", "Analytics Dashboards"],
  },
  {
    num: "04",
    name: "Growth Strategy",
    desc: "The roadmap that connects every system into one compounding revenue engine built to scale.",
    items: ["Brand & Positioning", "Revenue Modelling", "Systems Architecture", "Scale Planning"],
  },
];

export default function Services() {
  return (
    <>
      <style>{`
        .services-section {
          height: 100svh;
          background: #0a0a0a;
          display: flex;
          flex-direction: column;
          padding-top: 52px;
          overflow: hidden;
        }
        .services-top {
          display: flex;
          flex-direction: row;
          align-items: flex-end;
          justify-content: space-between;
          padding: clamp(24px,4vh,52px) clamp(24px,4vw,72px);
          flex-shrink: 0;
        }
        .services-headline {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(36px,5.5vw,84px);
          font-weight: 400;
          font-style: italic;
          color: #ffffff;
          letter-spacing: -0.02em;
          line-height: 1.05;
        }
        .services-label {
          font-family: 'DM Sans', sans-serif;
          font-size: 12px;
          font-weight: 300;
          color: rgba(255,255,255,0.35);
          letter-spacing: 0.08em;
          text-transform: uppercase;
          align-self: flex-end;
          white-space: nowrap;
          padding-left: clamp(24px,4vw,72px);
        }
        .services-rule {
          width: 100%;
          height: 1px;
          background: rgba(255,255,255,0.1);
          flex-shrink: 0;
        }
        .services-grid {
          flex: 1;
          min-height: 0;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
        }
        .service-card {
          display: flex;
          flex-direction: column;
          padding: clamp(20px,2.5vh,36px) clamp(16px,2vw,32px);
          border-right: 1px solid rgba(255,255,255,0.08);
        }
        .service-card:last-child {
          border-right: none;
        }
        .service-num {
          font-family: 'DM Sans', sans-serif;
          font-size: 11px;
          font-weight: 400;
          letter-spacing: 0.1em;
          color: rgba(255,255,255,0.3);
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: clamp(14px,2vh,28px);
        }
        .service-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: rgba(255,255,255,0.5);
          flex-shrink: 0;
        }
        .service-name {
          font-family: 'DM Sans', sans-serif;
          font-size: clamp(16px,1.6vw,24px);
          font-weight: 500;
          color: #ffffff;
          letter-spacing: -0.02em;
          margin-bottom: clamp(10px,1.2vh,16px);
        }
        .service-desc {
          font-family: 'DM Sans', sans-serif;
          font-size: clamp(11px,0.8vw,13px);
          font-weight: 300;
          color: rgba(255,255,255,0.4);
          line-height: 1.7;
          margin-bottom: auto;
        }
        .service-items {
          padding-top: clamp(16px,2vh,24px);
        }
        .service-item {
          font-family: 'DM Sans', sans-serif;
          font-size: clamp(10px,0.75vw,12px);
          font-weight: 300;
          color: rgba(255,255,255,0.3);
          padding: 6px 0;
          border-top: 1px solid rgba(255,255,255,0.06);
        }
        .service-item:last-child {
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }
        @media (max-width: 768px) {
          .services-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .service-card:nth-child(2n) {
            border-right: none;
          }
          .service-card {
            border-bottom: 1px solid rgba(255,255,255,0.08);
          }
          .services-top {
            flex-direction: column;
            align-items: flex-start;
            gap: 16px;
          }
          .services-label {
            padding-left: 0;
          }
        }
        @media (max-width: 480px) {
          .services-grid {
            grid-template-columns: 1fr;
            overflow-y: auto;
          }
          .service-card {
            border-right: none;
          }
        }
      `}</style>

      <section className="services-section">
        <div className="services-top">
          <h2 className="services-headline">Revenue systems that compound.</h2>
          <span className="services-label">What I build</span>
        </div>
        <div className="services-rule" />
        <div className="services-grid">
          {SERVICES.map((service) => (
            <div key={service.num} className="service-card">
              <div className="service-num">
                <span className="service-dot" />
                {service.num}
              </div>
              <div className="service-name">{service.name}</div>
              <div className="service-desc">{service.desc}</div>
              <div className="service-items">
                {service.items.map((item) => (
                  <div key={item} className="service-item">{item}</div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
