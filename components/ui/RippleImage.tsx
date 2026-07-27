"use client";
import { useEffect, useRef } from "react";

interface Props {
  src: string;
  alt?: string;
  style?: React.CSSProperties;
  className?: string;
}

export default function RippleImage({ src, alt = "", style, className }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true })!;

    let w = 0, h = 0;
    let curr: Float32Array;
    let prev: Float32Array;
    let srcData: ImageData;
    let rafId: number;
    let ready = false;

    const img = new window.Image();
    img.src = src;

    const init = () => {
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width  = w;
      canvas.height = h;

      // Draw image cover-cropped
      const ir = img.naturalWidth / img.naturalHeight;
      const cr = w / h;
      let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight;
      if (ir > cr) { sw = Math.round(sh * cr); sx = Math.round((img.naturalWidth - sw) / 2); }
      else          { sh = Math.round(sw / cr); sy = 0; }
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);

      srcData = ctx.getImageData(0, 0, w, h);
      curr = new Float32Array(w * h);
      prev = new Float32Array(w * h);
      ready = true;
    };

    img.onload = () => { init(); loop(); };

    const drop = (px: number, py: number) => {
      if (!ready) return;
      const r = Math.max(4, Math.round(w * 0.012));
      const cx = Math.round(px);
      const cy = Math.round(py);
      for (let dy = -r; dy <= r; dy++) {
        for (let dx = -r; dx <= r; dx++) {
          if (dx * dx + dy * dy <= r * r) {
            const nx = cx + dx, ny = cy + dy;
            if (nx >= 0 && nx < w && ny >= 0 && ny < h) {
              curr[ny * w + nx] = 600;
            }
          }
        }
      }
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      drop(
        (e.clientX - rect.left) * (w / rect.width),
        (e.clientY - rect.top)  * (h / rect.height),
      );
    };
    canvas.addEventListener("mousemove", onMove);

    const loop = () => {
      rafId = requestAnimationFrame(loop);
      if (!ready) return;

      // Physics
      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const i = y * w + x;
          const next = (prev[i - 1] + prev[i + 1] + prev[i - w] + prev[i + w]) * 0.5 - curr[i];
          curr[i] = next * 0.984;
        }
      }
      // Swap
      [curr, prev] = [prev, curr];

      // Render displaced pixels
      const out = ctx.createImageData(w, h);
      const sd  = srcData.data;
      const od  = out.data;

      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const i  = y * w + x;
          const dx = Math.round((prev[i + 1] - prev[i - 1]) * 0.12);
          const dy = Math.round((prev[i + w] - prev[i - w]) * 0.12);
          const sx = Math.max(0, Math.min(w - 1, x + dx));
          const sy = Math.max(0, Math.min(h - 1, y + dy));
          const si = (sy * w + sx) * 4;
          const di = i * 4;
          od[di]     = sd[si];
          od[di + 1] = sd[si + 1];
          od[di + 2] = sd[si + 2];
          od[di + 3] = sd[si + 3];
        }
      }
      ctx.putImageData(out, 0, 0);
    };

    const ro = new ResizeObserver(() => { if (ready) init(); });
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener("mousemove", onMove);
      ro.disconnect();
    };
  }, [src]);

  return (
    <canvas
      ref={canvasRef}
      aria-label={alt}
      className={className}
      style={{ display: "block", width: "100%", height: "100%", ...style }}
    />
  );
}
