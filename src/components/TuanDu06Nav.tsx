"use client";

import { useEffect, useRef, useState } from "react";
import { RegistrationLink } from "@/components/RegistrationLink";

const mono = { fontFamily: "var(--font-mono)", fontSize: "0.68rem", letterSpacing: "0.14em", textTransform: "uppercase" as const };

/**
 * Hai thứ nổi trên trang tuần-du 06:
 * 1. thanh "ngày 1 · 2 · 3 · 4" dưới header, sáng theo ngày đang đọc, bấm để nhảy tới;
 * 2. nút giữ chỗ nhỏ, hiện từ ngày 2 cho tới khi người đọc tới mục thông tin và đăng ký.
 */
export function TuanDu06Nav({ days, formHref }: { days: number; formHref: string }) {
  const [active, setActive] = useState(0);
  const [showNav, setShowNav] = useState(false);
  const [showCta, setShowCta] = useState(false);
  const lastY = useRef(0);
  const goingDown = useRef(true);

  useEffect(() => {
    let raf = 0;
    const calc = () => {
      raf = 0;
      const vh = window.innerHeight;
      const top = (id: string) => document.getElementById(id)?.getBoundingClientRect().top ?? Infinity;
      const first = top("ngay-1");
      const stays = top("luu-tru");
      const info = top("dang-ky");
      let cur = 0;
      for (let i = 1; i <= days; i++) if (top(`ngay-${i}`) < vh * 0.4) cur = i;
      setActive(cur);
      setShowNav(first < 90 && stays > 160);
      // nút nổi chỉ hiện khi đang cuộn xuống; cuộn ngược lên thì lặng đi cho thoáng
      const y = window.scrollY;
      if (Math.abs(y - lastY.current) > 6) {
        goingDown.current = y > lastY.current;
        lastY.current = y;
      }
      setShowCta(top("ngay-2") < vh * 0.5 && info > vh * 0.85 && goingDown.current);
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
  }, [days]);

  const go = (i: number) => {
    const el = document.getElementById(`ngay-${i}`);
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const y = el.getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <>
      <nav
        aria-label="các ngày của hành trình"
        className="td6-nav"
        style={{
          position: "fixed",
          top: 66,
          left: 0,
          right: 0,
          zIndex: 40,
          display: "flex",
          justifyContent: "center",
          pointerEvents: showNav ? "auto" : "none",
          opacity: showNav ? 1 : 0,
          transform: showNav ? "translateY(0)" : "translateY(-8px)",
          transition: "opacity .35s ease, transform .35s ease",
        }}
      >
        <div className="td6-glass" style={{ display: "flex", alignItems: "center", gap: "0.2rem", padding: "0.15rem 0.5rem", background: "rgba(250,248,243,0.82)", backdropFilter: "blur(14px) saturate(160%)", WebkitBackdropFilter: "blur(14px) saturate(160%)", border: "1px solid var(--color-mist)", borderRadius: 999, marginTop: "0.5rem", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.7), 0 6px 22px rgba(40,40,30,0.08)" }}>
          <span style={{ ...mono, color: "var(--color-stone)", padding: "0 0.5rem" }}>ngày</span>
          {Array.from({ length: days }, (_, k) => k + 1).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => go(n)}
              aria-current={active === n ? "true" : undefined}
              aria-label={`tới ngày ${n}`}
              style={{ ...mono, minWidth: 44, height: 44, display: "flex", alignItems: "center", justifyContent: "center", background: "none", border: "none", cursor: "pointer", color: active === n ? "var(--color-ink)" : "var(--color-stone)", position: "relative" }}
            >
              {n}
              <span style={{ position: "absolute", left: "50%", bottom: 9, width: active === n ? 16 : 0, height: 1, background: "var(--color-cham-dem)", transform: "translateX(-50%)", transition: "width .3s ease" }} />
            </button>
          ))}
        </div>
      </nav>

      <div
        className="td6-fab"
        style={{
          position: "fixed",
          left: "50%",
          bottom: "1.2rem",
          zIndex: 40,
          transform: showCta ? "translate(-50%, 0)" : "translate(-50%, 140%)",
          opacity: showCta ? 1 : 0,
          pointerEvents: showCta ? "auto" : "none",
          transition: showCta ? "transform .6s cubic-bezier(.34,1.45,.5,1), opacity .3s ease" : "transform .3s ease-in, opacity .25s ease",
        }}
      >
        <RegistrationLink href={formHref} programName="tuần-du 06 (nút nổi)" className="cta-btn cta-btn--solid">
          giữ chỗ <span className="ar">→</span>
        </RegistrationLink>
      </div>
    </>
  );
}
