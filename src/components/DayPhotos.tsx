"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type DayPhoto = { src?: string; alt: string; caption?: string; /** vùng giữ lại khi cắt theo khung ngang, ví dụ "50% 70%" */ focus?: string };

const INTERVAL = 4500;
/** Điểm dừng dự kiến của một cú vuốt: v (px/s) trượt dần theo tỉ lệ giảm tốc 0.998, như cuộn của hệ thống. */
const project = (v: number) => ((v / 1000) * 0.998) / (1 - 0.998);
/** Kéo quá mép thì càng kéo càng nặng tay, không chặn cứng. */
const rubber = (over: number, dim: number) => (over * dim * 0.55) / (dim + 0.55 * Math.abs(over));

/**
 * Ảnh nơi chốn của một ngày: một khung slide duy nhất cho đỡ tốn chỗ.
 * Ảnh đi theo ngón tay từng pixel, nhả tay thì lướt tiếp theo đà vuốt và dừng ở ảnh gần nhất;
 * kéo quá ảnh đầu hoặc ảnh cuối có lực cản. Có thể chộp lại khi ảnh đang lướt.
 * Tự chạy chậm khi đang hiện trên màn hình; dừng khi rê chuột, đang kéo, tab ẩn, hoặc khi người xem bật giảm chuyển động.
 */
export function DayPhotos({ photos, ratio = "3 / 2" }: { photos: DayPhoto[]; ratio?: string }) {
  const n = photos.length;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduce, setReduce] = useState(false);
  const [visible, setVisible] = useState(false);
  const [offset, setOffset] = useState<number | null>(null); // px khi đang kéo, null khi để CSS tự lướt
  const fig = useRef<HTMLElement | null>(null);
  const view = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const g = useRef<{ id: number; x0: number; y0: number; base: number; locked: boolean; hist: { x: number; t: number }[]; raw: number } | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduce(mq.matches);
    const on = () => setReduce(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    if (n < 2 || paused || reduce || !visible || offset !== null) return;
    const t = window.setInterval(() => {
      if (!document.hidden) setI((v) => (v + 1) % n);
    }, INTERVAL);
    return () => window.clearInterval(t);
  }, [n, paused, reduce, visible, offset]);

  useEffect(() => {
    const el = fig.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, [n]);

  if (!n) return null;
  const cur = photos[Math.min(i, n - 1)];

  const down = (e: React.PointerEvent) => {
    if (n < 2 || (e.pointerType === "mouse" && e.button !== 0)) return;
    g.current = { id: e.pointerId, x0: e.clientX, y0: e.clientY, base: 0, locked: false, hist: [{ x: e.clientX, t: performance.now() }], raw: 0 };
  };

  const move = (e: React.PointerEvent) => {
    const s = g.current;
    const v = view.current;
    const t = track.current;
    if (!s || !v || !t || e.pointerId !== s.id) return;
    const dx = e.clientX - s.x0;
    const dy = e.clientY - s.y0;
    if (!s.locked) {
      if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) {
        g.current = null; // người xem đang cuộn dọc
        return;
      }
      if (Math.abs(dx) < 8) return;
      s.locked = true;
      // chộp từ đúng vị trí đang hiển thị, kể cả khi ảnh còn đang lướt
      s.base = new DOMMatrixReadOnly(getComputedStyle(t).transform).m41;
      v.setPointerCapture(e.pointerId);
    }
    s.hist.push({ x: e.clientX, t: performance.now() });
    if (s.hist.length > 6) s.hist.shift();
    const w = v.clientWidth;
    let pos = s.base + dx;
    const min = -(n - 1) * w;
    if (pos > 0) pos = rubber(pos, w);
    else if (pos < min) pos = min + rubber(pos - min, w);
    s.raw = s.base + dx;
    setOffset(pos);
  };

  const up = (e: React.PointerEvent) => {
    const s = g.current;
    const v = view.current;
    g.current = null;
    if (!s || !v || !s.locked || e.pointerId !== s.id) return;
    const w = v.clientWidth;
    const a = s.hist[0];
    const b = s.hist[s.hist.length - 1];
    const vel = b.t > a.t ? ((b.x - a.x) / (b.t - a.t)) * 1000 : 0; // px/s
    // dự đoán chỗ sẽ dừng, rồi chọn ảnh gần chỗ đó nhất; đi tối đa 1 ảnh mỗi cú vuốt cho dễ đoán
    const projected = s.raw + project(vel);
    const target = Math.max(0, Math.min(n - 1, Math.round(-projected / w)));
    const from = Math.round(-s.base / w);
    const next = Math.max(from - 1, Math.min(from + 1, target));
    setI(Math.max(0, Math.min(n - 1, next)));
    setOffset(null);
  };

  return (
    <figure ref={fig} style={{ margin: "0 0 1.8rem" }} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div
        ref={view}
        role="group"
        aria-roledescription="slide ảnh"
        aria-label={`ảnh ${i + 1} trên ${n}`}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        style={{ position: "relative", width: "100%", aspectRatio: ratio, overflow: "hidden", borderRadius: 4, background: "var(--color-mist)", touchAction: "pan-y", userSelect: "none", cursor: n > 1 ? "grab" : undefined }}
      >
        <div
          ref={track}
          style={{
            display: "flex",
            height: "100%",
            transform: offset !== null ? `translateX(${offset}px)` : `translateX(${-i * 100}%)`,
            transition: offset !== null || reduce ? "none" : "transform .6s cubic-bezier(.2,.8,.2,1)",
            willChange: "transform",
          }}
        >
          {photos.map((p, k) => (
            <div key={p.src ?? p.alt} aria-hidden={k !== i} style={{ position: "relative", flex: "0 0 100%", height: "100%" }}>
              {p.src ? (
                <Image src={p.src} alt={p.alt} fill draggable={false} sizes="(max-width: 760px) 100vw, 40rem" style={{ objectFit: "cover", objectPosition: p.focus ?? "50% 50%" }} />
              ) : (
                <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem", textAlign: "center", border: "1px dashed var(--color-stone)", fontFamily: "var(--font-mono)", fontSize: "0.68rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--color-stone)", background: "repeating-linear-gradient(135deg, transparent 0 14px, rgba(0,0,0,0.025) 14px 15px)" }}>
                  ảnh · {p.alt}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <figcaption style={{ marginTop: "0.6rem", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem" }}>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.64rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--color-stone)" }}>{cur.caption ?? cur.alt}</span>
        {n > 1 ? (
          <span style={{ display: "flex", gap: "0.2rem", flexShrink: 0 }}>
            {photos.map((p, k) => (
              <button key={p.src ?? p.alt} type="button" onClick={() => setI(k)} aria-label={`xem ảnh ${k + 1}`} aria-current={k === i} style={{ width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center", background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                <span style={{ width: k === i ? 18 : 7, height: 7, borderRadius: 4, background: k === i ? "var(--color-ink)" : "var(--color-stone)", opacity: k === i ? 0.85 : 0.4, transition: "width .3s ease, opacity .3s ease" }} />
              </button>
            ))}
          </span>
        ) : null}
      </figcaption>
    </figure>
  );
}
