"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type DayPhoto = { src?: string; alt: string; caption?: string };

const INTERVAL = 4500;

/**
 * Ảnh nơi chốn của một ngày, dạng slide tự chạy trong một khung duy nhất để tiết kiệm chỗ.
 * Tạm dừng khi rê chuột, khi đang focus, khi tab bị ẩn; người dùng bật giảm chuyển động thì không tự chạy.
 * Một ảnh thì hiện tĩnh. Không có ảnh thì không hiện gì.
 */
export function DayPhotos({ photos, ratio = "3 / 2" }: { photos: DayPhoto[]; ratio?: string }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduce, setReduce] = useState(false);
  const [visible, setVisible] = useState(false);
  const box = useRef<HTMLElement | null>(null);
  const startX = useRef<number | null>(null);
  const n = photos.length;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduce(mq.matches);
    const on = () => setReduce(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    if (n < 2 || paused || reduce || !visible) return;
    const t = window.setInterval(() => {
      if (!document.hidden) setI((v) => (v + 1) % n);
    }, INTERVAL);
    return () => window.clearInterval(t);
  }, [n, paused, reduce, visible]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, [n]);

  if (!n) return null;
  const go = (d: number) => setI((v) => (v + d + n) % n);
  const cur = photos[i];

  return (
    <figure
      ref={box}
      style={{ margin: "0 0 1.8rem" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        role="group"
        aria-roledescription="slide ảnh"
        aria-label={`ảnh ${i + 1} trên ${n}`}
        style={{ position: "relative", width: "100%", aspectRatio: ratio, overflow: "hidden", borderRadius: 4, background: "var(--color-mist)", touchAction: "pan-y" }}
        onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (startX.current === null) return;
          const dx = e.changedTouches[0].clientX - startX.current;
          startX.current = null;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        }}
      >
        {photos.map((p, k) => (
          <div key={p.src ?? p.alt} aria-hidden={k !== i} style={{ position: "absolute", inset: 0, opacity: k === i ? 1 : 0, transition: "opacity .9s ease" }}>
            {p.src ? (
              <Image src={p.src} alt={p.alt} fill sizes="(max-width: 760px) 100vw, 40rem" style={{ objectFit: "cover" }} />
            ) : (
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem", textAlign: "center", border: "1px dashed var(--color-stone)", fontFamily: "var(--font-mono)", fontSize: "0.68rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--color-stone)", background: "repeating-linear-gradient(135deg, transparent 0 14px, rgba(0,0,0,0.025) 14px 15px)" }}>
                ảnh · {p.alt}
              </div>
            )}
          </div>
        ))}
      </div>
      <figcaption style={{ marginTop: "0.6rem", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem" }}>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.64rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--color-stone)" }}>{cur.caption ?? cur.alt}</span>
        {n > 1 ? (
          <span style={{ display: "flex", gap: "0.2rem", flexShrink: 0 }}>
            {photos.map((p, k) => (
              <button
                key={p.src ?? p.alt}
                type="button"
                onClick={() => setI(k)}
                aria-label={`xem ảnh ${k + 1}`}
                aria-current={k === i}
                style={{ width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center", background: "none", border: "none", cursor: "pointer", padding: 0 }}
              >
                <span style={{ width: k === i ? 18 : 7, height: 7, borderRadius: 4, background: k === i ? "var(--color-ink)" : "var(--color-stone)", opacity: k === i ? 0.85 : 0.4, transition: "width .3s ease, opacity .3s ease" }} />
              </button>
            ))}
          </span>
        ) : null}
      </figcaption>
    </figure>
  );
}
