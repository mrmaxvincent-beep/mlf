"use client";

import { useEffect, useRef } from "react";

const W = 72;

/** Mỗi dải: độ rộng, độ đậm, biên độ uốn, lệch pha theo chiều dọc, lệch ngang, độ nhoè, và (nếu có) vệt sáng trôi trên dải đó. */
type Strand = { w: number; o: number; amp: number; ph: number; dx: number; blur: number; flow?: { dash: string; dur: number; w: number } };
const STRANDS: Strand[] = [
  { w: 18, o: 0.16, amp: 1.0, ph: 0, dx: 0, blur: 4 },
  { w: 11, o: 0.24, amp: 1.35, ph: 70, dx: -5, blur: 2.5 },
  { w: 9, o: 0.22, amp: 0.8, ph: 150, dx: 8, blur: 2.5 },
  { w: 5, o: 0.5, amp: 1.15, ph: 30, dx: 3, blur: 1.2, flow: { dash: "70 210", dur: 9, w: 2.4 } },
  { w: 3, o: 0.8, amp: 0.9, ph: 110, dx: -10, blur: 0.4, flow: { dash: "34 150 12 190", dur: 12, w: 1.6 } },
  { w: 2.2, o: 0.9, amp: 1.5, ph: 190, dx: 12, blur: 0, flow: { dash: "52 230", dur: 7, w: 1.4 } },
  { w: 1.4, o: 0.85, amp: 0.7, ph: 60, dx: -16, blur: 0 },
  { w: 1.1, o: 0.7, amp: 1.25, ph: 220, dx: 17, blur: 0, flow: { dash: "18 140", dur: 5.5, w: 1 } },
];
const CENTER = 3;

function build(h: number, amp: number, ph: number) {
  const cx = W / 2;
  const a = 13 * amp;
  const y0 = -240 + (ph % 240);
  let d = `M${cx} ${y0}`;
  let sign = ph % 480 < 240 ? 1 : -1;
  for (let y = y0; y < h + 240; y += 240) {
    d += ` C${cx + a * 1.9 * sign} ${y + 60} ${cx + a * 1.9 * sign} ${y + 180} ${cx} ${y + 240}`;
    sign = -sign;
  }
  return d;
}

/**
 * Dòng sông bằng ánh sáng trắng chạy dọc lề trái: vài dải to mờ làm thân nước,
 * xen nhiều dải mảnh sáng đan nhau, và các vệt sáng trôi theo dòng.
 * Đặt bên trong một phần tử `position: relative`; nó tự co giãn theo chiều cao của phần tử cha.
 */
export function RiverLine() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const host = svg?.parentElement;
    if (!svg || !host) return;
    const bodies = Array.from(svg.querySelectorAll<SVGPathElement>("path[data-s]"));
    const flows = Array.from(svg.querySelectorAll<SVGPathElement>("path[data-f]"));
    const dot = svg.querySelector<SVGCircleElement>("circle[data-dot]");
    const center = bodies[CENTER];
    if (!center) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const lens = new Map<SVGPathElement, number>();

    const update = () => {
      if (!lens.size) return;
      if (reduce.matches) {
        bodies.forEach((p) => (p.style.strokeDashoffset = "0"));
        if (dot) dot.style.opacity = "0";
        return;
      }
      const r = host.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.75 - r.top) / r.height));
      bodies.forEach((el) => el.style.setProperty("stroke-dashoffset", String((lens.get(el) ?? 0) * (1 - p))));
      if (dot) {
        const cl = lens.get(center) ?? 0;
        const pt = center.getPointAtLength(cl * p);
        dot.setAttribute("cx", String(pt.x));
        dot.setAttribute("cy", String(pt.y));
        dot.style.opacity = p > 0.003 && p < 0.997 ? "1" : "0";
      }
    };

    const draw = () => {
      const h = host.offsetHeight;
      svg.setAttribute("viewBox", `0 0 ${W} ${h}`);
      bodies.forEach((p, i) => {
        const s = STRANDS[i];
        const d = build(h, s.amp, s.ph);
        p.setAttribute("d", d);
        const len = p.getTotalLength();
        lens.set(p, len);
        p.style.strokeDasharray = String(len);
      });
      flows.forEach((p) => {
        const s = STRANDS[Number(p.dataset.f)];
        p.setAttribute("d", build(h, s.amp, s.ph));
      });
      update();
    };

    const ro = new ResizeObserver(draw);
    ro.observe(host);
    window.addEventListener("scroll", update, { passive: true });
    reduce.addEventListener("change", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", update);
      reduce.removeEventListener("change", update);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      preserveAspectRatio="none"
      style={{ position: "absolute", left: `max(-18px, calc(max(0px, (100% - 46rem) / 2) - 1.1rem - ${(W - 44) / 2}px))`, top: 0, width: W, height: "100%", pointerEvents: "none", overflow: "visible", zIndex: 1 }}
    >
      {STRANDS.map((s, i) => (
        <path
          key={`s${i}`}
          data-s={i}
          fill="none"
          stroke="#ffffff"
          strokeWidth={s.w}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={s.o}
          transform={`translate(${s.dx} 0)`}
          style={{ filter: s.blur ? `blur(${s.blur}px)` : "drop-shadow(0 0 2.5px rgba(255,255,255,0.95)) drop-shadow(0 0 1px rgba(70,90,100,0.3))" }}
        />
      ))}
      {STRANDS.map((s, i) =>
        s.flow ? (
          <path
            key={`f${i}`}
            data-f={i}
            fill="none"
            stroke="#ffffff"
            strokeWidth={s.flow.w}
            strokeLinecap="round"
            opacity={0.95}
            transform={`translate(${s.dx} 0)`}
            style={{ strokeDasharray: s.flow.dash, animation: `td6-rdash2 ${s.flow.dur}s linear infinite`, filter: "drop-shadow(0 0 4px #fff)" }}
          />
        ) : null,
      )}
      {/* điểm sáng trôi theo mặt nước, đúng chỗ người đọc đang tới */}
      <circle data-dot r={3.6} cx={W / 2} cy={0} fill="#ffffff" style={{ opacity: 0, transition: "opacity .3s ease", filter: "drop-shadow(0 0 6px rgba(255,255,255,1)) drop-shadow(0 0 2px rgba(70,90,100,0.4))" }} />
    </svg>
  );
}
