import Link from "next/link";

const COLS = [
  {
    heading: "Contact",
    links: [
      { label: "WhatsApp",          href: "https://wa.me/918002261848",          ext: true },
      { label: "rsakchamm@gmail.com",  href: "mailto:rsakchamm@gmail.com",             ext: false },
      { label: "@thesakchamr",      href: "https://instagram.com/thesakchamr",   ext: true },
    ],
  },
  {
    heading: "Services",
    links: [
      { label: "Acquisition",  href: "/about", ext: false },
      { label: "Conversion",   href: "/about", ext: false },
      { label: "Retention",    href: "/about", ext: false },
      { label: "Scale",        href: "/about", ext: false },
    ],
  },
  {
    heading: "Playbooks",
    links: [],
    note: "Free lead magnets — coming soon.",
  },
  {
    heading: "Info",
    links: [
      { label: "About",   href: "/about", ext: false },
      { label: "Work",    href: "/work",         ext: false },
      { label: "Contact", href: "/contact",      ext: false },
    ],
  },
];

export default function SiteFooter() {
  return (
    <>
      <style>{`
        .sf-footer {
          background:  #ffffff;
          border-top:  1px solid rgba(10,10,10,0.72);
          border-bottom: 1px solid rgba(10,10,10,0.72);
          display:     grid;
          grid-template-columns: repeat(4,1fr);
        }
        .sf-col {
          display:        flex;
          flex-direction: column;
          justify-content: space-between;
          padding:        clamp(28px,4.5vh,56px) clamp(24px,3vw,44px);
          border-right:   1px solid rgba(10,10,10,0.72);
          min-height:     clamp(220px,28vh,320px);
        }
        .sf-col:first-child { border-left: 1px solid rgba(10,10,10,0.72); }

        .sf-heading {
          font-family:    'DM Sans', sans-serif;
          font-size:      12px;
          font-weight:    400;
          letter-spacing: 0.01em;
          color:          #0a0a0a;
          display:        flex;
          align-items:    center;
          gap:            8px;
        }
        .sf-dot {
          display:       inline-block;
          width:         5px; height: 5px;
          border-radius: 50%;
          background:    #0a0a0a;
          flex-shrink:   0;
        }

        .sf-links {
          display:        flex;
          flex-direction: column;
          gap:            2px;
        }
        .sf-link {
          font-family:     'DM Sans', sans-serif;
          font-size:       12px;
          font-weight:     300;
          color:           rgba(10,10,10,0.55);
          text-decoration: none;
          letter-spacing:  0.01em;
          line-height:     1.75;
          transition:      color 0.2s;
        }
        .sf-link:hover { color: #0a0a0a; }
        .sf-note {
          font-family:    'DM Sans', sans-serif;
          font-size:      11px;
          font-weight:    300;
          color:          rgba(10,10,10,0.28);
          font-style:     italic;
          letter-spacing: 0.01em;
          line-height:    1.6;
        }

        @media (max-width: 700px) {
          .sf-footer { grid-template-columns: 1fr 1fr; }
          .sf-col:nth-child(2) { border-right: none; }
          .sf-col:nth-child(3) { border-top: 1px solid rgba(10,10,10,0.72); }
          .sf-col:nth-child(4) { border-top: 1px solid rgba(10,10,10,0.72); border-right: none; }
        }
        @media (max-width: 480px) {
          .sf-footer { grid-template-columns: 1fr; }
          .sf-col { border-right: 1px solid rgba(10,10,10,0.72); border-top: 1px solid rgba(10,10,10,0.72); min-height: auto; padding: 24px 20px; }
          .sf-col:first-child { border-top: none; }
          .sf-col:nth-child(2) { border-right: 1px solid rgba(10,10,10,0.72); }
          .sf-col:nth-child(4) { border-right: 1px solid rgba(10,10,10,0.72); }
        }
      `}</style>

      <footer className="sf-footer">
        {COLS.map((col) => (
          <div key={col.heading} className="sf-col">
            <span className="sf-heading">
              <span className="sf-dot" />
              {col.heading}
            </span>
            <div className="sf-links">
              {col.links.map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  className="sf-link"
                  {...(l.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {l.label}
                </Link>
              ))}
              {col.note && <span className="sf-note">{col.note}</span>}
            </div>
          </div>
        ))}
      </footer>
    </>
  );
}
