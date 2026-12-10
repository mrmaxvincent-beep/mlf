"use client";

import { useEffect, useRef } from "react";

/**
 * Một dòng sông mảnh chạy dọc lề trái của phần thân trang, vẽ dần theo nhịp cuộn.
 * Đặt bên trong một phần tử `position: relative`; nó tự co giãn theo chiều cao của phần tử cha.
 */
export function RiverLine() {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const path = pathRef.current;
    const host = svg?.parentElement;
    if (!svg || !path || !host) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let len = 0;

    const update = () => {
      if (!len) return;
      if (reduce.matches) {
        path.style.strokeDashoffset = "0";
        return;
      }
      const r = host.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.7 - r.top) / r.height));
      path.style.strokeDashoffset = String(len * (1 - p));
    };

    const draw = () => {
      const h = host.offsetHeight;
      const w = 22;
      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
      let d = "M11 0";
      for (let y = 0; y < h; y += 240) {
        const flip = (y / 240) % 2 === 0;
        d += ` C${flip ? 2 : 20} ${y + 80} ${flip ? 20 : 2} ${y + 160} 11 ${y + 240}`;
      }
      path.setAttribute("d", d);
      len = path.getTotalLength();
      path.style.strokeDasharray = String(len);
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
      style={{ position: "absolute", left: "max(0.4rem, calc(50% - 22rem))", top: 0, width: 22, height: "100%", pointerEvents: "none", overflow: "visible" }}
    >
      <path ref={pathRef} fill="none" stroke="#7fb3c4" strokeWidth={2} strokeLinecap="round" opacity={0.85} strokeDashoffset={1e6} />
    </svg>
  );
}
