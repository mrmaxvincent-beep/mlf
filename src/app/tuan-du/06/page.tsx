import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Reveal } from "@/components/Reveal";
import { Disclosure } from "@/components/Disclosure";
import { RegistrationLink } from "@/components/RegistrationLink";
import { RiverLine } from "@/components/RiverLine";
import { routes } from "@/lib/nav";
import { hero, loiNgo, days, stayIntro, stays, forWhom, faqs, closing } from "@/data/tuanDu06";

export const metadata: Metadata = {
  title: "tuần-du 06 · điệu hoà phù sa",
  description:
    "tuần-du 06 · điệu hoà phù sa: 4 ngày 3 đêm ở An Giang và Thất Sơn vào tháng 7. Đi thuyền trên sông Hậu, ngồi bên khung dệt người Chăm, chèo xuồng vào rừng tràm, lên núi Cấm, đứng trên cánh đồng Óc Eo. Mỗi chiều một vòng-trà.",
};

const mono: React.CSSProperties = {
  fontFamily: "var(--font-mono)",
  fontSize: "0.7rem",
  letterSpacing: "0.16em",
  textTransform: "uppercase",
  color: "var(--color-stone)",
};

const body: React.CSSProperties = {
  fontFamily: "var(--font-sans)",
  fontSize: "1.02rem",
  lineHeight: 1.95,
  color: "var(--color-ink)",
  margin: "0 0 1.2rem",
};

export default function TuanDu06Page() {
  return (
    <>
      <Header />

      {/* ============ HERO ============ */}
      <div style={{ position: "relative", overflow: "hidden", paddingBottom: "11rem" }}>
        <div className="wrap" style={{ paddingTop: "6.5rem", textAlign: "center" }}>
          <Breadcrumb trail={[{ label: "tuần-du", href: routes.tuanDu }, { label: "tuần-du 06" }]} />
          <span className="eyebrow" style={{ marginTop: "3rem" }}>{hero.number}</span>
          <h1 style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 300, fontSize: "clamp(2.8rem, 9vw, 4.8rem)", lineHeight: 1.05, color: "var(--color-ink)", margin: "0 0 1.4rem" }}>
            {hero.title}
          </h1>
          <p style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "1.2rem", lineHeight: 1.5, color: "var(--color-ink)", margin: "0 0 1.6rem" }}>{hero.tagline}</p>
          <p style={{ ...mono, margin: 0 }}>{hero.meta.join("  ·  ")}</p>
        </div>
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 160"
          preserveAspectRatio="none"
          style={{ position: "absolute", left: 0, right: 0, bottom: 0, width: "100%", height: "9rem", display: "block" }}
        >
          <g className="td6-flow" fill="none" stroke="var(--color-cham-dem)" strokeWidth={1.2}>
            <path opacity={0.5} d="M-200 40 q50 -10 100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0" />
            <path opacity={0.35} d="M-140 80 q50 -9 100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0" />
            <path opacity={0.22} d="M-180 122 q50 -8 100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0" />
          </g>
        </svg>
      </div>

      {/* ============ THÂN TRANG: dòng sông chạy dọc lề trái ============ */}
      <div style={{ position: "relative" }}>
        <RiverLine />

        {/* lời ngỏ */}
        <section className="td6-col" style={{ paddingTop: "3rem", paddingBottom: "6rem" }}>
          <Reveal>
            <span className="eyebrow">lời ngỏ</span>
            <p style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 300, fontSize: "clamp(1.35rem, 3.6vw, 1.75rem)", lineHeight: 1.55, color: "var(--color-ink)", margin: "0 0 2rem" }}>
              {loiNgo.lead}
            </p>
            {loiNgo.paras.map((p) => (
              <p key={p} style={body}>{p}</p>
            ))}
            <p style={{ ...mono, margin: "2.2rem 0 0", color: "var(--color-cham-dem)" }}>{loiNgo.course.join("  ›  ")}</p>
          </Reveal>
        </section>

        {/* bốn khúc sông */}
        {days.map((d) => (
          <section key={d.n} className="td6-col" style={{ paddingTop: "1rem", paddingBottom: "6rem" }}>
            <Reveal>
              <div style={{ position: "relative" }}>
                <span className="td6-dot" aria-hidden="true" />
                <span style={{ ...mono, display: "block", color: "var(--color-cham-dem)", marginBottom: "0.7rem" }}>{d.n}</span>
                <h2 style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 300, fontSize: "clamp(2.2rem, 7vw, 3.2rem)", lineHeight: 1.08, color: "var(--color-ink)", margin: "0 0 0.4rem" }}>{d.title}</h2>
                <p style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "1.2rem", lineHeight: 1.4, color: "var(--color-stone)", margin: "0 0 1.2rem" }}>{d.sub}</p>
                <p style={{ ...mono, letterSpacing: "0.08em", textTransform: "none", margin: "0 0 1.6rem" }}>{d.route}</p>
              </div>
              <p style={body}>{d.p}</p>

              <div style={{ margin: "2rem 0 0.4rem" }}>
                <Disclosure
                  trigger={<span style={{ ...mono, color: "var(--color-ink)" }}>lịch trong ngày</span>}
                >
                  <ul className="td6-sched">
                    {d.schedule.map(([t, x]) => (
                      <li key={t}>
                        <time>{t}</time>
                        <span>{x}</span>
                      </li>
                    ))}
                  </ul>
                </Disclosure>
              </div>

              <div style={{ marginTop: "2.2rem", paddingLeft: "1.2rem", borderLeft: "1px solid var(--color-cham-dem)" }}>
                <span style={{ ...mono, display: "block", marginBottom: "0.5rem", color: "var(--color-cham-dem)" }}>vòng-trà</span>
                <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.88rem", lineHeight: 1.7, color: "var(--color-stone)", margin: "0 0 0.7rem" }}>{d.tea.where}</p>
                <p style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "clamp(1.25rem, 3.4vw, 1.5rem)", lineHeight: 1.45, color: "var(--color-ink)", margin: 0 }}>{d.tea.q}</p>
              </div>
            </Reveal>
          </section>
        ))}

        {/* ba đêm, ba bến */}
        <section className="td6-col" style={{ paddingBottom: "6rem" }}>
          <Reveal>
            <span className="eyebrow">ba đêm, ba bến</span>
            <p style={{ ...body, marginBottom: "1.6rem" }}>{stayIntro}</p>
            <div>
              {stays.map((s, i) => (
                <div key={s.n} style={{ display: "grid", gridTemplateColumns: "4.5rem 1fr", gap: "1rem", padding: "1rem 0", borderTop: i === 0 ? "1px solid var(--color-mist)" : "none", borderBottom: "1px solid var(--color-mist)" }}>
                  <span style={{ ...mono, paddingTop: "0.35rem" }}>{s.n}</span>
                  <div>
                    <span style={{ display: "block", fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "1.3rem", lineHeight: 1.3, color: "var(--color-ink)" }}>{s.name}</span>
                    <span style={{ display: "block", fontFamily: "var(--font-sans)", fontSize: "0.88rem", color: "var(--color-stone)" }}>{s.where}</span>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* dành cho ai */}
        <section className="td6-col" style={{ paddingBottom: "6rem" }}>
          <Reveal>
            <span className="eyebrow">dành cho ai</span>
            {forWhom.map((p) => (
              <p key={p} style={body}>{p}</p>
            ))}
          </Reveal>
        </section>

        {/* những điều cần biết */}
        <section className="td6-col" style={{ paddingBottom: "5rem" }}>
          <Reveal>
            <span className="eyebrow">những điều cần biết</span>
            <div style={{ borderTop: "1px solid var(--color-mist)" }}>
              {faqs.map((f) => (
                <Disclosure key={f.q} trigger={<span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "1.2rem", lineHeight: 1.4, color: "var(--color-ink)" }}>{f.q}</span>}>
                  <p style={{ ...body, fontSize: "0.95rem", color: "var(--color-stone)", margin: 0 }}>{f.a}</p>
                </Disclosure>
              ))}
            </div>
            <div style={{ marginTop: "2.6rem" }}>
              <RegistrationLink href="https://forms.gle/fBbYr3dUDHqZkh9bA" programName="tuần-du 06" className="cta-btn cta-btn--solid">
                giữ chỗ cho tuần-du 06 <span className="ar">→</span>
              </RegistrationLink>
            </div>
          </Reveal>
        </section>
      </div>

      {/* ============ KHÉP ============ */}
      <Reveal className="wrap" style={{ textAlign: "center", padding: "3rem 1.5rem 6rem" }}>
        {closing.map((l) => (
          <p key={l} style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 300, fontSize: "clamp(1.4rem, 4vw, 1.9rem)", lineHeight: 1.6, color: "var(--color-ink)", margin: 0 }}>{l}</p>
        ))}
        <p style={{ ...mono, margin: "1.8rem 0 0" }}>mộc</p>
      </Reveal>

      <div className="wrap" style={{ marginBottom: "5rem", textAlign: "center" }}>
        <Link className="mono-link tap" href={routes.tuanDu} style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--color-stone)" }}>
          ← xem lại tuần-du
        </Link>
      </div>

      <Footer />
    </>
  );
}
