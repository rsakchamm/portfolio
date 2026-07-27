"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark]         = useState(false);
  const pathname = usePathname();

  const FOREIGN = ["साक्षम", "サクシャム", "ساكشام", "삭샴", "Σάκσαμ", "Саксам", "萨克沙姆", "ศักษัม", "საქშამი", "שאקשאם"];
  const LOGO_VARIANTS = FOREIGN.flatMap(f => [f, "Sakcham Raj"]);
  const [logoIdx, setLogoIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setLogoIdx(i => (i + 1) % LOGO_VARIANTS.length), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  // Continuously track whether nav sits over a dark section (every frame)
  useEffect(() => {
    let rafId: number;
    let prev = false;
    const loop = () => {
      const els = document.querySelectorAll<HTMLElement>("[data-dark]");
      let over = false;
      els.forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.top < 52 && r.bottom > 0) over = true;
      });
      if (over !== prev) { prev = over; setDark(over); }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const fg   = dark ? "rgba(255,255,255,0.9)"  : "rgba(10,10,10,0.9)";
  const fgDim = dark ? "rgba(255,255,255,0.65)" : "rgba(10,10,10,0.65)";

  const linkStyle = (href: string): React.CSSProperties => ({
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "13px",
    fontWeight: 400,
    letterSpacing: "0.01em",
    color: pathname === href ? fg : fgDim,
    textDecoration: "none",
    transition: "color 0.35s",
  });

  return (
    <>
      <style>{`
        .tnav-link:hover { color: rgba(10,10,10,0.9) !important; }

        /* Mobile */
        .tnav-center, .tnav-right { display: flex; }
        .tnav-burger { display: none; }
        @media(max-width: 680px) {
          .tnav-center, .tnav-right { display: none; }
          .tnav-burger { display: flex; }
        }

        /* Mobile menu */
        .tnav-overlay {
          position: fixed; inset: 0; z-index: 998;
          background: #ffffff;
          display: flex; flex-direction: column; justify-content: center;
          padding: 0 28px;
          transform: translateX(100%);
          transition: transform 0.45s cubic-bezier(0.16,1,0.3,1);
        }
        .tnav-overlay.open { transform: translateX(0); }
        .tnav-mob-link {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(40px, 10vw, 68px);
          font-weight: 400; letter-spacing: -0.02em; line-height: 1.1;
          color: rgba(10,10,10,0.85);
          text-decoration: none;
          padding: 14px 0;
          border-bottom: 1px solid rgba(10,10,10,0.07);
          opacity: 0; transform: translateX(24px);
          transition: opacity 0.4s cubic-bezier(0.16,1,0.3,1),
                      transform 0.4s cubic-bezier(0.16,1,0.3,1),
                      color 0.2s;
          display: block;
        }
        .tnav-overlay.open .tnav-mob-link { opacity: 1; transform: translateX(0); }
        .tnav-mob-link:hover { color: rgba(10,10,10,0.35); }
      `}</style>

      {/* ── Bar ── */}
      <nav style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 1000,
        height: "52px",
        display: "flex",
        alignItems: "center",
        padding: "0 clamp(20px, 4vw, 56px)",
        transform: "translateY(0)",
      }}>

        {/* Left — Logo */}
        <Link href="/" style={{
          flex: 1,
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "13px",
          fontWeight: 500,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: logoIdx % 2 === 0 ? "#7B2FBE" : fg,
          textDecoration: "none",
          transition: "color 0.35s",
        }}>
          {LOGO_VARIANTS[logoIdx]}
        </Link>

        {/* Centre — Links */}
        <div className="tnav-center" style={{
          gap: "32px",
          position: "absolute",
          left: "50%",
          transform: "translateX(-50%)",
        }}>
          {[
            { href: "/about", label: "About"    },
          ].map(l => (
            <Link
              key={l.href}
              href={l.href}
              className="tnav-link"
              style={linkStyle(l.href)}
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Right — CTA + Burger */}
        <div style={{ flex: 1, display: "flex", justifyContent: "flex-end", alignItems: "center" }}>
          <Link
            href="/contact"
            className="tnav-right tnav-link"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "13px",
              fontWeight: 400,
              letterSpacing: "0.01em",
              color: fg,
              textDecoration: "none",
              transition: "color 0.35s",
            }}
          >
            Work With Me
          </Link>

          {/* Mobile burger */}
          <button
            className="tnav-burger"
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Menu"
            style={{
              background: "none", border: "none",
              flexDirection: "column", gap: "5px", padding: "4px", cursor: "pointer",
            }}
          >
            {[0,1,2].map(i => (
              <span key={i} style={{
                display: "block", width: "20px", height: "1px",
                background: dark ? "rgba(255,255,255,0.9)" : "rgba(10,10,10,0.8)",
                transition: "transform 0.35s, opacity 0.35s",
                transform:
                  menuOpen && i===0 ? "rotate(45deg) translate(4px,4px)"  :
                  menuOpen && i===2 ? "rotate(-45deg) translate(4px,-4px)" : "none",
                opacity: menuOpen && i===1 ? 0 : 1,
              }}/>
            ))}
          </button>
        </div>

      </nav>

      {/* ── Mobile overlay ── */}
      <div className={`tnav-overlay${menuOpen ? " open" : ""}`}>
        {[
          { href: "/about",   label: "About",        delay: "0ms"  },
          { href: "/contact", label: "Work With Me", delay: "55ms" },
        ].map(l => (
          <Link key={l.href} href={l.href} className="tnav-mob-link"
            style={{ transitionDelay: menuOpen ? l.delay : "0ms" }}>
            {l.label}
          </Link>
        ))}
      </div>
    </>
  );
}
