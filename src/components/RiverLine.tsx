"use client";

import { useEffect, useRef } from "react";

const W = 44;

/**
 * Một dòng sông thật sự uốn lượn chạy dọc lề trái, nằm sát mép cột nội dung,
 * và chảy dần ra theo nhịp cuộn.
 * Đặt bên trong một phần tử `position: relative`; nó tự co giãn theo chiều cao của phần tử cha.
 */
export function RiverLine() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const host = svg?.parentElement;
    if (!svg || !host) return;
    const paths = Array.from(svg.querySelectorAll<SVGPathElement>("path[data-r]"));
    const main = svg.querySelector<SVGPathElement>("path[data-main]");
    const center = svg.querySelector<SVGPathElement>("path[data-c]");
    const dot = svg.querySelector<SVGCircleElement>("circle[data-dot]");
    if (!main) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let len = 0;

    const update = () => {
      if (!len) return;
      if (reduce.matches) {
        paths.forEach((p) => (p.style.strokeDashoffset = "0"));
        if (dot) dot.style.opacity = "0";
        return;
      }
      const r = host.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.75 - r.top) / r.height));
      paths.forEach((el) => (el.style.strokeDashoffset = String(len * (1 - p))));
      if (center && dot) {
        const pt = center.getPointAtLength(len * p);
        dot.setAttribute("cx", String(pt.x));
        dot.setAttribute("cy", String(pt.y));
        dot.style.opacity = p > 0.003 && p < 0.997 ? "1" : "0";
      }
    };

    const draw = () => {
      const h = host.offsetHeight;
      svg.setAttribute("viewBox", `0 0 ${W} ${h}`);
      const cx = W / 2;
      const a = 14;
      // mỗi khúc 240px, uốn sang trái rồi sang phải
      let d = `M${cx} 0`;
      let sign = 1;
      for (let y = 0; y < h + 240; y += 240) {
        d += ` C${cx + a * 1.9 * sign} ${y + 60} ${cx + a * 1.9 * sign} ${y + 180} ${cx} ${y + 240}`;
        sign = -sign;
      }
      paths.forEach((p) => p.setAttribute("d", d));
      svg.querySelector("path[data-f]")?.setAttribute("d", d);
      len = main.getTotalLength();
      paths.forEach((p) => {
        p.style.strokeDasharray = String(len);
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
      style={{ position: "absolute", left: "calc(max(0px, (100% - 46rem) / 2) - 1.1rem)", top: 0, width: W, height: "100%", pointerEvents: "none", overflow: "visible", zIndex: 1 }}
    >
      {/* hai bờ sông là hai vệt sáng trắng có quầng, nét giữa mảnh hơn; thêm một vệt sáng nhỏ trôi dọc dòng chảy */}
      <g style={{ filter: "drop-shadow(0 0 3px rgba(255,255,255,0.95)) drop-shadow(0 0 1px rgba(70,90,100,0.35))" }}>
        <path data-r data-main fill="none" stroke="#ffffff" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" opacity={0.95} transform="translate(-9 0)" />
        <path data-r fill="none" stroke="#ffffff" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" opacity={0.9} transform="translate(9 0)" />
        <path data-r data-c fill="none" stroke="#ffffff" strokeWidth={0.9} strokeLinecap="round" strokeLinejoin="round" opacity={0.6} />
      </g>
      <path data-f className="td6-rflow" fill="none" stroke="#ffffff" strokeWidth={2.4} strokeLinecap="round" opacity={0.85} style={{ filter: "drop-shadow(0 0 5px rgba(255,255,255,1))" }} />
      {/* điểm sáng trôi theo mặt nước, đúng chỗ người đọc đang tới */}
      <circle data-dot r={3.6} cx={W / 2} cy={0} fill="#ffffff" style={{ opacity: 0, transition: "opacity .3s ease", filter: "drop-shadow(0 0 6px rgba(255,255,255,1)) drop-shadow(0 0 2px rgba(70,90,100,0.4))" }} />
    </svg>
  );
}
