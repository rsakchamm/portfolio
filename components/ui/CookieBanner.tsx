"use client";
import { useEffect, useState } from "react";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("sakcham_raj_cookies")) {
      setTimeout(() => setVisible(true), 1200);
    }
  }, []);

  const accept = () => {
    localStorage.setItem("sakcham_raj_cookies", "accepted");
    setLeaving(true);
    setTimeout(() => setVisible(false), 500);
  };

  const decline = () => {
    localStorage.setItem("sakcham_raj_cookies", "declined");
    setLeaving(true);
    setTimeout(() => setVisible(false), 500);
  };

  if (!visible) return null;

  return (
    <>
      <style>{`
        .ck-banner {
          position: fixed;
          bottom: clamp(16px, 3vh, 32px);
          left: 50%;
          transform: translateX(-50%) translateY(${leaving ? "20px" : "0"});
          z-index: 99998;
          background: #0a0a0a;
          color: #ffffff;
          display: flex;
          align-items: center;
          gap: 24px;
          padding: 14px 20px;
          white-space: nowrap;
          opacity: ${leaving ? 0 : 1};
          transition: opacity 0.45s cubic-bezier(0.16,1,0.3,1),
                      transform 0.45s cubic-bezier(0.16,1,0.3,1);
          pointer-events: all;
        }
        .ck-text {
          font-family: 'DM Sans', sans-serif;
          font-size: 12px;
          font-weight: 300;
          letter-spacing: 0.01em;
          color: rgba(255,255,255,0.65);
        }
        .ck-actions {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-shrink: 0;
        }
        .ck-accept {
          font-family: 'DM Sans', sans-serif;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #ffffff;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0;
          transition: opacity 0.2s;
        }
        .ck-accept:hover { opacity: 0.6; }
        .ck-decline {
          font-family: 'DM Sans', sans-serif;
          font-size: 11px;
          font-weight: 300;
          letter-spacing: 0.06em;
          color: rgba(255,255,255,0.38);
          background: none;
          border: none;
          cursor: pointer;
          padding: 0;
          transition: opacity 0.2s;
        }
        .ck-decline:hover { opacity: 0.6; }
        .ck-divider {
          width: 1px;
          height: 12px;
          background: rgba(255,255,255,0.15);
          flex-shrink: 0;
        }
        @media (max-width: 600px) {
          .ck-banner {
            white-space: normal;
            flex-direction: column;
            align-items: flex-start;
            gap: 14px;
            left: 16px;
            right: 16px;
            transform: translateX(0) translateY(${leaving ? "20px" : "0"});
            width: auto;
          }
        }
      `}</style>

      <div className="ck-banner">
        <span className="ck-text">
          I use cookies to improve your experience.
        </span>
        <div className="ck-actions">
          <button className="ck-accept" onClick={accept}>Accept</button>
          <div className="ck-divider" />
          <button className="ck-decline" onClick={decline}>Decline</button>
        </div>
      </div>
    </>
  );
}
