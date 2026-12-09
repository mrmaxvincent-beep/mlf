import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WorkGallery } from "@/components/WorkGallery";
import { Reveal } from "@/components/Reveal";
import { routes } from "@/lib/nav";

export const metadata: Metadata = {
  title: "tranh · tea·mind",
  description: "màu và nét kể lại những mẩu chuyện nhặt nhạnh trên hành trình tìm cái-đẹp.",
};

const works = [
  { label: "ảnh · tranh màu nước", title: "", src: "/assets/teamind_tranh1.webp" },
  { label: "ảnh · tranh phong cảnh", title: "", src: "/assets/teamind_tranh2.webp" },
  { label: "ảnh · tranh tĩnh vật trà", title: "", src: "/assets/teamind_tranh03.webp" },
  { label: "ảnh · tranh chân dung", title: "", src: "/assets/teamind_tranh4.webp" },
];

const commissions = [
  {
    src: "/assets/tea.mind_tranh01.webp",
    name: "Beneath the Tree of Wisdom",
    vi: "Dưới Bóng Cây Trí Tuệ",
    story:
      "dành tặng một người cô 72 tuổi, vẫn thức đến khuya sửa bài cho học trò, nghiêm cẩn với từng con số và kiên nhẫn cùng học trò giải lại từng câu sai. Vũ nghĩ đến một cây cổ thụ đã đi qua nhiều mùa, rễ bám sâu, tán rộng và vững vàng, bên dưới có dòng suối nhỏ chảy qua những phiến đá: sự chính trực, trí tuệ và cái chở che âm thầm của người thầy.",
  },
  {
    src: "/assets/tea.mind_tranh02.webp",
    name: "The Grace of Being Free",
    vi: "Vẻ Đẹp Của Sự Tự Tại",
    story:
      "dành tặng một người cô 55 tuổi, dành nhiều tâm huyết cho khoa học nhưng vẫn vui vẻ, vô tư, gặp lỗi của học trò thì cùng tìm cách sửa bằng một nụ cười. Vũ hình dung một khoảng đồng cỏ rộng, triền núi xa, dòng sông uốn qua thung lũng; trên tảng đá có chiếc nón rơm, khăn vải, cuốn sách nhỏ in hoa, bình hoa đồng nội và một chú mèo nằm thong dong giữa nắng gió.",
  },
];

const orderSteps = [
  "bạn nhắn tea.mind qua Instagram, kể về người sẽ nhận tranh: vài chuyện nhỏ, thói quen, điều bạn nhớ nhất.",
  "Vũ trao đổi thêm, rồi đề xuất hình ảnh sẽ vẽ để bạn duyệt.",
  "Vũ vẽ trong khoảng 07 ngày và gửi tranh đến bạn.",
];

export default function TeaMindTranhPage() {
  return (
    <>
      <Header />

      <div className="wrap" style={{ paddingTop: "6.5rem" }}>
        <Breadcrumb trail={[{ label: "tea · mind", href: routes.teaMind }, { label: "tranh" }]} />
        <span className="eyebrow">tác phẩm · tea.mind</span>
        <h1 style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 300, fontSize: "clamp(2.4rem, 7vw, 3.6rem)", lineHeight: 1.1, color: "var(--color-ink)", margin: "0 0 1.6rem" }}>
          tranh
        </h1>
        <p style={{ fontFamily: "var(--font-sans)", fontSize: "1rem", lineHeight: 1.9, color: "var(--color-ink)", maxWidth: "48ch", margin: "0 0 3rem" }}>
          màu và nét kể lại những mẩu chuyện nhặt nhạnh trên hành trình tìm cái-đẹp. dưới đây là một vài tác phẩm đại diện.
        </p>
      </div>

      <Reveal className="wrap" style={{ marginBottom: "2.5rem" }}>
        <WorkGallery works={works} />
      </Reveal>

      <Reveal className="wrap" style={{ marginBottom: "5rem", textAlign: "center" }}>
        <p style={{ fontFamily: "var(--font-sans)", fontSize: "1.05rem", lineHeight: 1.85, color: "var(--color-ink)", margin: 0 }}>còn nhiều tác phẩm khác được cập nhật thường xuyên tại Instagram.</p>
      </Reveal>

      <div className="wrap" style={{ marginBottom: "4rem", textAlign: "center" }}>
        <a href="http://instagram.com/tea.mind/" target="_blank" rel="noopener" className="cta-btn">
          theo dõi tại ig <span className="ar">→</span>
        </a>
      </div>

      <div className="wrap" style={{ marginBottom: "1.4rem" }}>
        <span className="eyebrow">vẽ theo yêu cầu</span>
        <h2 style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 300, fontSize: "clamp(1.9rem, 5.5vw, 2.6rem)", lineHeight: 1.15, color: "var(--color-ink)", margin: "0 0 1.4rem" }}>
          vẽ tặng người mình thương
        </h2>
        <p style={{ fontFamily: "var(--font-sans)", fontSize: "1rem", lineHeight: 1.9, color: "var(--color-ink)", maxWidth: "52ch", margin: "0 0 1rem" }}>
          bạn kể cho Vũ nghe về một người: vài chuyện nhỏ, một thói quen, một điều bạn vẫn nhớ mãi. Vũ lắng nghe, nghĩ về người ấy, rồi tìm hình ảnh để vẽ thành một bức tranh dành riêng cho người nhận.
        </p>
        <p style={{ fontFamily: "var(--font-sans)", fontSize: "1rem", lineHeight: 1.9, color: "var(--color-ink)", maxWidth: "52ch", margin: 0 }}>
          một món quà không nằm ở chức danh hay thành tựu của người nhận, mà ở những chuyện rất nhỏ chỉ người tặng mới biết.
        </p>
      </div>

      <div className="wrap" style={{ marginBottom: "1.2rem" }}>
        <span style={{ display: "block", fontFamily: "var(--font-mono)", fontSize: "0.7rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--color-cham-dem)" }}>
          một câu chuyện có thật
        </span>
      </div>
      <div className="wrap" style={{ marginBottom: "1.6rem" }}>
        <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.95rem", lineHeight: 1.9, color: "var(--color-stone)", maxWidth: "56ch", margin: 0 }}>
          một bạn trẻ đang là nghiên cứu sinh ở Singapore nhờ Vũ vẽ hai bức tranh tặng hai cô giáo, nhân dịp trở về Việt Nam và gần đến Giáng sinh. Bạn mới làm việc cùng hai cô khoảng sáu tháng, nhưng nhớ về hai cô bằng những điều rất nhỏ: một cuộc điện thoại hỏi thăm, những buổi sửa bài đến khuya, một nụ cười khi học trò mắc lỗi, thói quen quên đọc email sau giờ làm.
        </p>
      </div>

      <div className="wrap" style={{ marginBottom: "3rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "2.4rem 2rem" }}>
          {commissions.map((c) => (
            <Reveal key={c.name}>
              <div style={{ position: "relative", width: "100%", aspectRatio: "1442 / 2560", overflow: "hidden", marginBottom: "1.1rem" }}>
                <Image src={c.src} alt={`${c.name}, tranh vẽ theo yêu cầu của tea·mind`} fill sizes="(max-width: 640px) 100vw, 50vw" style={{ objectFit: "cover" }} />
              </div>
              <span style={{ display: "block", fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 300, fontSize: "1.45rem", lineHeight: 1.25, color: "var(--color-cham-dem)", marginBottom: "0.2rem" }}>{c.name}</span>
              <span style={{ display: "block", fontFamily: "var(--font-sans)", fontSize: "0.85rem", color: "var(--color-stone)", marginBottom: "0.8rem" }}>{c.vi}</span>
              <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.92rem", lineHeight: 1.85, color: "var(--color-ink)", margin: 0 }}>{c.story}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="wrap" style={{ marginBottom: "1.2rem" }}>
        <span style={{ display: "block", fontFamily: "var(--font-mono)", fontSize: "0.7rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--color-cham-dem)", marginBottom: "1.2rem" }}>
          cách đặt tranh
        </span>
        <ol style={{ listStyle: "none", margin: "0 0 2rem", padding: 0, maxWidth: "56ch" }}>
          {orderSteps.map((s, i) => (
            <li key={i} style={{ display: "flex", gap: "1rem", padding: "0.9rem 0", borderTop: i === 0 ? "1px solid var(--color-mist)" : "none", borderBottom: "1px solid var(--color-mist)" }}>
              <span style={{ flex: "none", fontFamily: "var(--font-mono)", fontSize: "0.7rem", letterSpacing: "0.08em", color: "var(--color-stone)", paddingTop: "0.3rem" }}>0{i + 1}</span>
              <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.95rem", lineHeight: 1.8, color: "var(--color-ink)" }}>{s}</span>
            </li>
          ))}
        </ol>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "2.4rem 3rem", marginBottom: "2rem" }}>
          <div>
            <span style={{ display: "block", fontFamily: "var(--font-mono)", fontSize: "0.62rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--color-stone)", marginBottom: "0.4rem" }}>giá</span>
            <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "1.5rem", color: "var(--color-cham-dem)" }}>từ 1 – 2 triệu đồng/bức</span>
          </div>
          <div>
            <span style={{ display: "block", fontFamily: "var(--font-mono)", fontSize: "0.62rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--color-stone)", marginBottom: "0.4rem" }}>thời gian vẽ</span>
            <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "1.5rem", color: "var(--color-cham-dem)" }}>07 ngày/bức</span>
          </div>
        </div>
        <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.92rem", lineHeight: 1.85, color: "var(--color-ink)", maxWidth: "56ch", margin: 0 }}>
          tranh vẽ trên giấy Dó, biểu lụa kích thước 32 x 80 cm. Bạn cũng có thể đặt vẽ theo khổ riêng.
        </p>
      </div>

      <div className="wrap" style={{ marginBottom: "5rem" }}>
        <a href="http://instagram.com/tea.mind/" target="_blank" rel="noopener" className="cta-btn">
          nhắn tea.mind để đặt tranh <span className="ar">→</span>
        </a>
      </div>

      <div className="wrap" style={{ marginBottom: "3.5rem", textAlign: "center" }}>
        <span style={{ display: "block", fontFamily: "var(--font-mono)", fontSize: "0.7rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--color-cham-dem)", marginBottom: "1.4rem" }}>
          tham khảo thêm
        </span>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "baseline", gap: "1rem", flexWrap: "wrap" }}>
          <Link className="mono-link tap" href={routes.teaMindTra} style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--color-stone)" }}>
            trà
          </Link>
          <span style={{ color: "var(--color-mist)", fontSize: "0.7rem" }}>·</span>
          <Link className="mono-link tap" href={routes.teaMindGom} style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--color-stone)" }}>
            gốm
          </Link>
          <span style={{ color: "var(--color-mist)", fontSize: "0.7rem" }}>·</span>
          <Link className="mono-link tap" href={routes.teaMindLich} style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--color-stone)" }}>
            lịch
          </Link>
        </div>
      </div>

      <div className="wrap" style={{ marginBottom: "5rem", textAlign: "center" }}>
        <Link className="mono-link tap" href={routes.teaMind} style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--color-stone)" }}>
          ← xem lại tea.mind
        </Link>
      </div>

      <Footer />
    </>
  );
}
