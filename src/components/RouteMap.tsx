"use client";

import { Fragment, useEffect, useRef, useState } from "react";

type Stop = { name: string; note: string; day: string; km: number };

const ROW = 68;
const W = 64;

/**
 * Cung đường vẽ bằng nét bút mực. Khi cuộn qua, đường được vẽ dần và từng điểm dừng
 * sáng lên khi đi tới; những điểm chưa tới còn mờ.
 */
export function RouteMap({ stops, total }: { stops: Stop[]; total: number }) {
  const xs = stops.map((_, i) => (i % 2 === 0 ? 18 : 46));
  const ys = stops.map((_, i) => 24 + i * ROW);
  const h = ys[ys.length - 1] + 36;
  let d = `M${xs[0]} ${ys[0]}`;
  for (let i = 1; i < stops.length; i++) {
    const my = (ys[i - 1] + ys[i]) / 2;
    d += ` C${xs[i - 1]} ${my} ${xs[i]} ${my} ${xs[i]} ${ys[i]}`;
  }

  const box = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [lit, setLit] = useState(stops.length);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = box.current;
    const path = pathRef.current;
    if (!el || !path) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const len = path.getTotalLength();
    path.style.strokeDasharray = String(len);
    setReady(true);

    let raf = 0;
    const calc = () => {
      raf = 0;
      if (reduce.matches) {
        path.style.strokeDashoffset = "0";
        setLit(stops.length);
        return;
      }
      const y = window.innerHeight * 0.62 - el.getBoundingClientRect().top;
      const p = Math.min(1, Math.max(0, (y - ys[0]) / (ys[ys.length - 1] - ys[0])));
      path.style.strokeDashoffset = String(len * (1 - p));
      setLit(ys.filter((v) => v <= y).length);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(calc);
    };
    calc();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (raf) cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stops.length]);

  const on = (i: number) => !ready || i < lit;

  return (
    <div ref={box} style={{ position: "relative", height: h }}>
      <svg aria-hidden="true" width={W} height={h} viewBox={`0 0 ${W} ${h}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {/* một đường sáng duy nhất: vệt nền mờ cho chặng chưa tới, đường ánh sáng vàng vẽ dần có quầng sáng */}
        <path d={d} fill="none" stroke="#e6c4a6" strokeWidth={2} strokeLinecap="round" opacity={0.5} />
        <path ref={pathRef} d={d} fill="none" stroke="#c98a5c" strokeWidth={2.6} strokeLinecap="round" style={{ filter: "drop-shadow(0 0 3px rgba(230,185,152,0.95)) drop-shadow(0 0 9px rgba(201,138,92,0.55))" }} />
        {stops.map((s, i) => (
          <circle key={i} cx={xs[i]} cy={ys[i]} r={on(i) ? 5.5 : 4} fill={on(i) ? "#fbeee0" : "var(--color-cotton)"} stroke="#c98a5c" strokeWidth={2.2} opacity={on(i) ? 1 : 0.55} style={{ transition: "all .5s ease" }} />
        ))}
      </svg>
      {stops.map((s, i) => (
        <Fragment key={i}>
          <div style={{ position: "absolute", left: W + 14, top: ys[i] - 12, right: 0, opacity: on(i) ? 1 : 0.28, transform: on(i) ? "none" : "translateX(-6px)", transition: "opacity .6s ease, transform .6s ease" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "1.1rem", lineHeight: 1.2, color: "var(--color-ink)" }}>{s.name}</span>
            <span style={{ display: "block", fontFamily: "var(--font-sans)", fontSize: "0.8rem", lineHeight: 1.45, color: "var(--color-stone)" }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.66rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--color-cham-dem)", marginRight: "0.6rem" }}>{s.day}</span>
              {s.note}
            </span>
          </div>
          {s.km > 0 ? (
            <span
              style={{
                position: "absolute",
                left: W + 14,
                top: ys[i] + ROW / 2 + 5,
                fontFamily: "var(--font-mono)",
                fontSize: "0.64rem",
                letterSpacing: "0.08em",
                color: "var(--color-stone)",
                opacity: i + 1 < lit || !ready ? 1 : 0,
                transition: "opacity .6s ease",
              }}
            >
              ↓ khoảng {s.km} km
            </span>
          ) : null}
        </Fragment>
      ))}
      <span style={{ position: "absolute", left: W + 14, bottom: -34, fontFamily: "var(--font-mono)", fontSize: "0.68rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--color-ink)", opacity: on(stops.length - 1) ? 1 : 0, transition: "opacity .6s ease" }}>
        cả chuyến khoảng {total} km
      </span>
    </div>
  );
}
