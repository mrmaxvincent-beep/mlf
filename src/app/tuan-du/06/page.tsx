import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Reveal } from "@/components/Reveal";
import { Disclosure } from "@/components/Disclosure";
import { RegistrationLink } from "@/components/RegistrationLink";
import { RiverLine } from "@/components/RiverLine";
import { RouteMap } from "@/components/RouteMap";
import { DayPhotos } from "@/components/DayPhotos";
import { PhuSaDefs, HeroScene, VignetteRiver, VignettePlain, VignetteForest, VignetteMountain } from "@/components/PhuSaArt";
import { routes } from "@/lib/nav";
import { hero, loiNgo, days, stayIntro, stays, forWhom, faqs, closing, routeStops, routeTotalKm } from "@/data/tuanDu06";

export const metadata: Metadata = {
  title: "tuần-du 06 · điệu hoà phù sa",
  description:
    "tuần-du 06 · điệu hoà phù sa: 4 ngày 3 đêm ở An Giang và Thất Sơn vào tháng 7. Đi thuyền trên sông Hậu, ngồi bên khung dệt người Chăm, chèo xuồng vào rừng tràm, lên núi Cấm, đứng trên cánh đồng Óc Eo. Mỗi chiều một vòng-trà.",
};

const vignettes = [VignetteRiver, VignettePlain, VignetteForest, VignetteMountain];

/** Mỗi ngày một vùng đất, một nền màu riêng để nhìn là biết đã sang khúc sông khác. */
const tones = [
  { bg: "rgba(191, 224, 232, 0.34)", terrain: "sông" },
  { bg: "rgba(233, 237, 186, 0.46)", terrain: "đồng bằng" },
  { bg: "rgba(188, 214, 198, 0.42)", terrain: "rừng ngập nước" },
  { bg: "rgba(230, 185, 152, 0.26)", terrain: "núi" },
];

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
      <PhuSaDefs />
      <Header />

      {/* ============ HERO ============ */}
      <div style={{ position: "relative", overflow: "hidden", paddingBottom: "clamp(16rem, 46vw, 30rem)" }}>
        <div className="wrap" style={{ paddingTop: "6.5rem", textAlign: "center" }}>
          <Breadcrumb trail={[{ label: "tuần-du", href: routes.tuanDu }, { label: "tuần-du 06" }]} />
          <span className="eyebrow" style={{ marginTop: "3rem" }}>{hero.number}</span>
          <h1 style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 300, fontSize: "clamp(2.8rem, 9vw, 4.8rem)", lineHeight: 1.05, color: "var(--color-ink)", margin: "0 0 1.4rem" }}>
            {hero.title}
          </h1>
          <p style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "1.2rem", lineHeight: 1.5, color: "var(--color-ink)", margin: "0 0 1.6rem" }}>{hero.tagline}</p>
          <p style={{ ...mono, margin: 0 }}>{hero.meta.join("  ·  ")}</p>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: "clamp(16rem, 46vw, 30rem)", pointerEvents: "none", WebkitMaskImage: "linear-gradient(to bottom, #000 92%, transparent)", maskImage: "linear-gradient(to bottom, #000 92%, transparent)" }}>
          <HeroScene />
        </div>
      </div>

      {/* ============ THÂN TRANG: dòng sông chạy dọc lề trái ============ */}
      <div style={{ position: "relative", overflowX: "clip" }}>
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

        {/* cung đường */}
        <section className="td6-col" style={{ paddingBottom: "7rem" }}>
          <Reveal>
            <span className="eyebrow">cung đường</span>
            <p style={{ ...body, marginBottom: "2.2rem" }}>Bốn ngày đi từ Sài Gòn lên đầu nguồn sông Hậu rồi lên núi, mỗi chặng ngắn dần để có thời gian ngồi lại.</p>
            <RouteMap stops={routeStops} total={routeTotalKm} />
          </Reveal>
        </section>

        {/* bốn khúc sông */}
        {days.map((d, i) => {
          const Art = vignettes[i];
          return (
          <div key={d.n} style={{ background: tones[i].bg, borderTop: "1px solid var(--color-mist)", padding: "clamp(3.5rem, 8vw, 5.5rem) 0", position: "relative", overflow: "hidden" }}>
          <section className="td6-col">
            <Reveal>
              <div style={{ position: "relative" }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: "1.1rem", marginBottom: "1.1rem" }}>
                  <span aria-hidden="true" style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 300, fontSize: "clamp(4.2rem, 16vw, 6.6rem)", lineHeight: 0.85, color: "var(--color-cham-dem)", opacity: 0.32 }}>{d.n.replace("ngày ", "")}</span>
                  <span style={{ ...mono, color: "var(--color-cham-dem)" }}>{d.n} · {tones[i].terrain}</span>
                </div>
                <h2 style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 300, fontSize: "clamp(2.2rem, 7vw, 3.2rem)", lineHeight: 1.08, color: "var(--color-ink)", margin: "0 0 0.4rem" }}>{d.title}</h2>
                <p style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "1.2rem", lineHeight: 1.4, color: "var(--color-stone)", margin: "0 0 1.2rem" }}>{d.sub}</p>
                <p style={{ ...mono, letterSpacing: "0.08em", textTransform: "none", margin: "0 0 1.6rem" }}>{d.route}</p>
              </div>
              <div style={{ margin: "0 0 1.6rem" }}>
                <Art />
              </div>
              <p style={body}>{d.p}</p>
              <DayPhotos photos={d.photos} />

              <div style={{ margin: "2rem 0 0.4rem" }}>
                <span style={{ ...mono, display: "block", color: "var(--color-ink)", marginBottom: "0.4rem" }}>lịch trong ngày</span>
                <ul className="td6-sched">
                  {d.schedule.map(([t, x]) => (
                    <li key={t} style={x.startsWith("vòng-trà") ? { color: "var(--color-cham-dem)", fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "1.02rem" } : undefined}>
                      <time>{t}</time>
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ marginTop: "2.2rem", paddingLeft: "1.2rem", borderLeft: "1px solid var(--color-cham-dem)" }}>
                <span style={{ ...mono, display: "block", marginBottom: "0.5rem", color: "var(--color-cham-dem)" }}>vòng-trà</span>
                <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.88rem", lineHeight: 1.7, color: "var(--color-stone)", margin: "0 0 0.7rem" }}>{d.tea.where}</p>
                <p style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "clamp(1.25rem, 3.4vw, 1.5rem)", lineHeight: 1.45, color: "var(--color-ink)", margin: 0 }}>{d.tea.q}</p>
              </div>
            </Reveal>
          </section>
          </div>
          );
        })}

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
                    {s.photo ? (
                      <div style={{ marginBottom: "0.8rem" }}>
                        <DayPhotos photos={[s.photo]} />
                      </div>
                    ) : null}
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
