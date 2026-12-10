import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Reveal } from "@/components/Reveal";
import { Disclosure } from "@/components/Disclosure";
import { RegistrationLink } from "@/components/RegistrationLink";
import { RiverLine } from "@/components/RiverLine";
import { RouteMap } from "@/components/RouteMap";
import { TuanDu06Nav } from "@/components/TuanDu06Nav";
import { MusicToggle } from "@/components/MusicToggle";
import { DayPhotos } from "@/components/DayPhotos";
import { Accordion } from "@/components/Accordion";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PhuSaDefs, HeroScene, VignetteRiver, VignettePlain, VignetteForest, VignetteMountain } from "@/components/PhuSaArt";
import { routes } from "@/lib/nav";
import { hero, loiNgo, days, stayIntro, stays, forWhom, faqs, closing, routeStops, routeTotalKm, notes, refunds, makeNen, photoDemo, demoDayPhotos, demoStayPhotos } from "@/data/tuanDu06";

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
  { bg: "rgba(191, 224, 232, 0.34)", terrain: "rừng ngập nước" },
  { bg: "rgba(233, 237, 186, 0.46)", terrain: "núi" },
];

const mono: React.CSSProperties = {
  fontFamily: "var(--font-mono)",
  fontSize: "0.7rem",
  letterSpacing: "0.12em",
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
      <div style={{ position: "relative", overflow: "hidden", paddingBottom: "clamp(16rem, 31vw, 40rem)" }}>
        <div className="wrap" style={{ paddingTop: "6.5rem", textAlign: "center" }}>
          <Breadcrumb trail={[{ label: "tuần-du", href: routes.tuanDu }, { label: "tuần-du 06" }]} />
          <span className="eyebrow td6-rise" style={{ marginTop: "3rem", animationDelay: "0.1s" }}>{hero.number}</span>
          <h1 className="td6-rise" style={{ animationDelay: "0.3s", fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 300, fontSize: "clamp(2.8rem, 9vw, 4.8rem)", lineHeight: 1.02, letterSpacing: "-0.02em", color: "var(--color-ink)", margin: "0 0 1.4rem" }}>
            {hero.title}
          </h1>
          <p style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "1.2rem", lineHeight: 1.5, color: "var(--color-ink)", margin: "0 0 1.6rem" }}>
            {hero.tagline.split(" ").map((w, k) => (
              <span key={k} className="td6-rise" style={{ display: "inline-block", animationDelay: `${0.8 + k * 0.28}s`, marginRight: "0.3em" }}>{w}</span>
            ))}
          </p>
          <p className="td6-rise" style={{ ...mono, margin: 0, animationDelay: "2.1s" }}>{hero.meta.join("  ·  ")}</p>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: "clamp(16rem, 31vw, 40rem)", pointerEvents: "none", WebkitMaskImage: "linear-gradient(to bottom, #000 92%, transparent)", maskImage: "linear-gradient(to bottom, #000 92%, transparent)" }}>
          <HeroScene />
        </div>
      </div>

      {/* ============ THÂN TRANG: dòng sông chạy dọc lề trái ============ */}
      <div className="td6-scope" style={{ position: "relative", overflowX: "clip" }}>
        <RiverLine />
        <TuanDu06Nav days={days.length} formHref="https://forms.gle/fBbYr3dUDHqZkh9bA" />
        <MusicToggle />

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
          <div key={d.n} id={`ngay-${i + 1}`} style={{ background: i === 0 ? tones[i].bg : `linear-gradient(to bottom, ${tones[i - 1].bg} 0, transparent 9rem), ${tones[i].bg}`, borderTop: "1px solid var(--color-mist)", padding: "clamp(3.5rem, 8vw, 5.5rem) 0", position: "relative", overflow: "hidden" }}>
          <section className="td6-col">
            <Reveal>
              <div style={{ position: "relative" }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: "1.1rem", marginBottom: "1.1rem" }}>
                  <span aria-hidden="true" style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 300, fontSize: "clamp(4.2rem, 16vw, 6.6rem)", lineHeight: 0.85, color: "var(--color-cham-dem)", opacity: 0.32 }}>{d.n.replace("ngày ", "")}</span>
                  <span style={{ ...mono, color: "var(--color-cham-dem)" }}>{d.n} · {tones[i].terrain}</span>
                </div>
                <h2 style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 300, fontSize: "clamp(2.2rem, 7vw, 3.2rem)", lineHeight: 1.06, letterSpacing: "-0.015em", color: "var(--color-ink)", margin: "0 0 0.4rem" }}>{d.title}</h2>
                <p style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "1.2rem", lineHeight: 1.4, color: "var(--color-stone)", margin: "0 0 1.2rem" }}>{d.sub}</p>
                <p style={{ ...mono, letterSpacing: "0.08em", textTransform: "none", margin: "0 0 1.6rem" }}>{d.route}</p>
              </div>
              <div style={{ margin: "0 0 1.6rem" }}>
                <Art />
              </div>
              <p style={body}>{d.p}</p>
              <DayPhotos photos={d.photos.length ? d.photos : photoDemo ? demoDayPhotos[i] : []} />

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
        <section id="luu-tru" className="td6-col" style={{ paddingTop: "7rem", paddingBottom: "6rem" }}>
          <Reveal>
            <span className="eyebrow">ba đêm, ba bến</span>
            <p style={{ ...body, marginBottom: "1.6rem" }}>{stayIntro}</p>
            <div>
              {stays.map((s, i) => {
                const photo = s.photo ?? (photoDemo ? demoStayPhotos[i] : undefined);
                return (
                  <div key={s.n} style={{ display: "grid", gridTemplateColumns: "clamp(6.2rem, 26vw, 9rem) 1fr", gap: "1.1rem", alignItems: "center", padding: "0.9rem 0", borderTop: i === 0 ? "1px solid var(--color-mist)" : "none", borderBottom: "1px solid var(--color-mist)" }}>
                    <div style={{ position: "relative", width: "100%", aspectRatio: "4 / 3", overflow: "hidden", borderRadius: 4, background: "var(--color-mist)" }}>
                      {photo?.src ? (
                        <Image src={photo.src} alt={photo.alt} fill sizes="9rem" style={{ objectFit: "cover" }} />
                      ) : (
                        <span style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", border: "1px dashed var(--color-stone)", fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--color-stone)", background: "repeating-linear-gradient(135deg, transparent 0 10px, rgba(0,0,0,0.03) 10px 11px)" }}>ảnh</span>
                      )}
                    </div>
                    <div>
                      <span style={{ ...mono, display: "block", marginBottom: "0.25rem" }}>{s.n}</span>
                      <span style={{ display: "block", fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "1.3rem", lineHeight: 1.25, color: "var(--color-ink)" }}>{s.name}</span>
                      <span style={{ display: "block", fontFamily: "var(--font-sans)", fontSize: "0.86rem", lineHeight: 1.5, color: "var(--color-stone)" }}>{s.where}</span>
                    </div>
                  </div>
                );
              })}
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

        {/* điều làm nên hành trình này */}
        <section className="td6-col" style={{ paddingBottom: "6rem" }}>
          <Reveal>
            <span className="eyebrow">điều làm nên hành trình này</span>
            {makeNen.map((it, i) => (
              <div key={it.n} style={{ display: "flex", gap: "1.6rem", alignItems: "flex-start", paddingTop: i === 0 ? "0.6rem" : "2rem", marginTop: i === 0 ? 0 : "2rem", borderTop: i === 0 ? "none" : "1px solid var(--color-mist)" }}>
                <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 300, fontSize: "clamp(2.2rem, 6vw, 3rem)", lineHeight: 1, color: "var(--color-cham-dem)", minWidth: "3rem" }}>{it.n}</span>
                <div style={{ flex: 1 }}>
                  <span style={{ ...mono, display: "block", color: "var(--color-cham-dem)", marginBottom: "0.6rem" }}>{it.label}</span>
                  {it.body.map((p) => (
                    <p key={p} style={{ ...body, fontSize: "0.95rem", margin: "0 0 0.8rem" }}>{p}</p>
                  ))}
                </div>
              </div>
            ))}
          </Reveal>
        </section>

        {/* thông tin và đăng ký */}
        <section id="dang-ky" className="td6-col" style={{ paddingBottom: "3.5rem" }}>
          <Reveal>
            <span className="eyebrow">thông tin và đăng ký</span>
            <div className="info-grid" style={{ marginBottom: "2.2rem" }}>
              <div>
                <span style={{ ...mono, display: "block" }}>chi phí</span>
                <span style={{ display: "block", fontFamily: "var(--font-serif)", fontSize: "1.5rem", color: "var(--color-ink)", marginTop: "0.45rem" }}>9.000.000đ / người</span>
                <span style={{ display: "block", fontFamily: "var(--font-sans)", fontSize: "0.76rem", color: "var(--color-stone-alt)", marginTop: "0.25rem" }}>mức tạm tính khi đăng ký</span>
              </div>
              <div>
                <span style={{ ...mono, display: "block" }}>số lượng tối đa</span>
                <span style={{ display: "block", fontFamily: "var(--font-serif)", fontSize: "1.5rem", color: "var(--color-ink)", marginTop: "0.45rem" }}>15 người</span>
              </div>
            </div>
            <div style={{ border: "1px solid var(--color-mist)", background: "var(--color-paper)", padding: "1.6rem 1.7rem" }}>
              <span style={{ ...mono, display: "block", color: "var(--color-cham-dem)", marginBottom: "0.9rem" }}>về chi phí</span>
              <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.9rem", lineHeight: 1.85, color: "var(--color-ink)", textAlign: "justify", margin: "0 0 1rem" }}>
                Đây là một chuyến đi riêng, không phải tour thương mại có giá cố định, mà là một hành trình nhỏ nơi cả đoàn cùng chia sẻ chi phí tổ chức với nhau. Vì vậy chi phí mỗi người đóng gắn với số lượng người tham gia thật sự của chuyến: đoàn đông thì phần chi phí chung (xe, đội tổ chức, các khoản vận hành khác) được san sẻ cho nhiều người hơn nên mỗi người nhẹ hơn.
              </p>
              <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.9rem", lineHeight: 1.85, color: "var(--color-ink)", textAlign: "justify", margin: 0 }}>
                Mức 9.000.000đ/người là mức tạm tính để bạn đăng ký sớm mà không phải chờ đến sát ngày mới biết chi phí. Mức cuối cùng sẽ được xác nhận khi chốt số lượng người tham gia, và được thông báo đến bạn trước ngày khởi hành.
              </p>
            </div>
          </Reveal>
        </section>

        {/* giữ chỗ */}
        <section className="td6-col" style={{ paddingBottom: "4.5rem" }}>
          <Reveal>
            <RegistrationLink href="https://forms.gle/fBbYr3dUDHqZkh9bA" programName="tuần-du 06" className="cta-btn cta-btn--solid">
              giữ chỗ cho tuần-du 06 <span className="ar">→</span>
            </RegistrationLink>
          </Reveal>
        </section>

        {/* chú ý: tinh thần, ăn uống, chỗ ở, năng lượng chung */}
        <section className="td6-col" style={{ paddingBottom: "2.6rem" }}>
          <Reveal>
            <span className="eyebrow">chú ý</span>
            <div style={{ borderTop: "1px solid var(--color-mist)" }}>
              {notes.map((n) => (
                <Disclosure animated key={n.title} trigger={<span style={{ ...mono, color: "var(--color-cham-dem)" }}>{n.title}</span>}>
                  {n.body.map((p) => (
                    <p key={p} style={{ ...body, fontSize: "0.95rem", margin: "0 0 0.9rem" }}>{p}</p>
                  ))}
                </Disclosure>
              ))}
            </div>
          </Reveal>
        </section>

        {/* chính sách hoàn hủy */}
        <section className="td6-col" style={{ paddingBottom: "1.4rem" }}>
          <Reveal>
            <Accordion label="chính sách hoàn hủy">
              <span style={{ ...mono, display: "block", color: "var(--color-cham-dem)", marginBottom: "0.9rem" }}>1. huỷ từ phía người tham gia</span>
              {refunds.map((r) => (
                <div key={r.when} className="tl-row">
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--color-stone)", lineHeight: 1.6 }}>{r.when}</span>
                  <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.88rem", lineHeight: 1.7, color: "var(--color-ink)" }}>{r.what}</span>
                </div>
              ))}
              <div style={{ borderLeft: "2px solid var(--color-stone)", padding: "1rem 1.4rem", margin: "1.4rem 0 2.2rem" }}>
                <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.82rem", lineHeight: 1.8, color: "var(--color-stone-alt)", margin: 0 }}>Người tham gia có thể chuyển suất cho người khác (thông báo trước ít nhất 7 ngày).</p>
              </div>
              <span style={{ ...mono, display: "block", color: "var(--color-cham-dem)", marginBottom: "0.5rem" }}>2. huỷ do bất khả kháng</span>
              <p style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "0.9rem", color: "var(--color-stone)", margin: "0 0 1.1rem" }}>Dịch bệnh, thiên tai, chiến tranh, chính sách nhà nước…</p>
              <div style={{ padding: "1.3rem", border: "1px solid var(--color-mist)", marginBottom: "1rem" }}>
                <span style={{ ...mono, display: "block", color: "var(--color-cham-dem)", marginBottom: "0.6rem" }}>từ phía BTC</span>
                <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.86rem", lineHeight: 1.75, color: "var(--color-ink)", margin: 0 }}>Nếu BTC buộc phải huỷ chương trình, 100% chi phí sẽ được bảo lưu hoặc hoàn lại theo lựa chọn của người tham gia.</p>
              </div>
              <div style={{ padding: "1.3rem", border: "1px solid var(--color-mist)" }}>
                <span style={{ ...mono, display: "block", color: "var(--color-cham-dem)", marginBottom: "0.6rem" }}>từ phía người tham gia</span>
                <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.86rem", lineHeight: 1.75, color: "var(--color-ink)", margin: "0 0 0.7rem" }}>Nếu không thể đến do lệnh cấm di chuyển hoặc lý do bất khả kháng, 100% chi phí được bảo lưu cho chương trình sau.</p>
                <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.86rem", lineHeight: 1.75, color: "var(--color-ink)", margin: 0 }}>Nếu tự quyết định huỷ do lo ngại cá nhân, áp dụng chính sách huỷ thông thường ở mục 1.</p>
              </div>
            </Accordion>
          </Reveal>
        </section>

        {/* câu hỏi thường gặp */}
        <section className="td6-col" style={{ paddingBottom: "2rem" }}>
          <Reveal>
            <FaqAccordion items={faqs} initialCount={faqs.length} />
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
