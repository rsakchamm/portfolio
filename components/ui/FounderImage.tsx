"use client";
import { useEffect, useRef } from "react";

export default function FounderImage({ src }: { src: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true })!;

    let w = 0, h = 0;
    let srcData: ImageData;
    let ready = false;
    let rafId: number;
    let mx = -1, my = -1;
    let strength = 0;
    let target = 0;
    let dirty = true;

    const img = new window.Image();
    img.src = src;

    const draw = () => {
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      if (!w || !h) return;
      canvas.width  = w;
      canvas.height = h;

      const ir = img.naturalWidth / img.naturalHeight;
      const cr = w / h;
      let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight;
      if (ir > cr) { sw = Math.round(sh * cr); sx = Math.round((img.naturalWidth - sw) / 2); }
      else          { sh = Math.round(sw / cr); sy = 0; }
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
      srcData = ctx.getImageData(0, 0, w, h);
      ready = true;
    };

    img.onload = () => { draw(); loop(); };

    const onMove = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      mx = (e.clientX - r.left) * (w / r.width);
      my = (e.clientY - r.top)  * (h / r.height);
      target = 1;
      dirty = true;
    };
    const onLeave = () => { target = 0; };

    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseleave", onLeave);

    const loop = () => {
      rafId = requestAnimationFrame(loop);
      if (!ready) return;

      const prev = strength;
      strength += (target - strength) * 0.07;
      const settled = Math.abs(strength - prev) < 0.0005;

      if (!dirty && settled) return;
      dirty = !settled;

      if (strength < 0.003) {
        ctx.putImageData(srcData, 0, 0);
        return;
      }

      const radius = Math.round(Math.min(w, h) * 0.28);
      const amp    = 28 * strength; // wave amplitude in pixels
      const freq   = 0.06;          // spatial frequency of rings

      const sd = srcData.data;
      const out = new Uint8ClampedArray(sd);

      const x0 = Math.max(0,     Math.floor(mx - radius));
      const x1 = Math.min(w - 1, Math.ceil (mx + radius));
      const y0 = Math.max(0,     Math.floor(my - radius));
      const y1 = Math.min(h - 1, Math.ceil (my + radius));

      for (let y = y0; y <= y1; y++) {
        for (let x = x0; x <= x1; x++) {
          const dx   = x - mx;
          const dy   = y - my;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist >= radius || dist < 0.5) continue;

          const falloff = 1 - dist / radius;
          const wave    = Math.sin(dist * freq) * amp * falloff;
          const angle   = Math.atan2(dy, dx);

          const nx = Math.max(0, Math.min(w - 1, Math.round(x + Math.cos(angle) * wave)));
          const ny = Math.max(0, Math.min(h - 1, Math.round(y + Math.sin(angle) * wave)));

          const si = (ny * w + nx) * 4;
          const di = (y  * w + x)  * 4;
          out[di]     = sd[si];
          out[di + 1] = sd[si + 1];
          out[di + 2] = sd[si + 2];
          out[di + 3] = sd[si + 3];
        }
      }

      ctx.putImageData(new ImageData(out, w, h), 0, 0);
    };

    const ro = new ResizeObserver(() => { if (img.complete) draw(); });
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
      ro.disconnect();
    };
  }, [src]);

  return (
    <canvas
      ref={canvasRef}
      style={{ display: "block", width: "100%", height: "100%" }}
    />
  );
}
