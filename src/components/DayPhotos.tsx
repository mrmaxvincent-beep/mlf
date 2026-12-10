import Image from "next/image";

export type DayPhoto = { src: string; alt: string; caption?: string };

/** Ảnh nơi chốn của một ngày: 1 ảnh thì trải rộng, 2 ảnh chia đôi, 3 ảnh trở lên thì một ảnh rộng và các ảnh nhỏ bên dưới. Không có ảnh thì không hiện gì. */
export function DayPhotos({ photos }: { photos: DayPhoto[] }) {
  if (!photos.length) return null;
  const [first, ...rest] = photos;
  const fig = (p: DayPhoto, ratio: string) => (
    <figure key={p.src} style={{ margin: 0 }}>
      <div style={{ position: "relative", width: "100%", aspectRatio: ratio, overflow: "hidden", borderRadius: 4, background: "var(--color-mist)" }}>
        <Image src={p.src} alt={p.alt} fill sizes="(max-width: 760px) 100vw, 40rem" style={{ objectFit: "cover" }} />
      </div>
      {p.caption ? (
        <figcaption style={{ marginTop: "0.5rem", fontFamily: "var(--font-mono)", fontSize: "0.64rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--color-stone)" }}>{p.caption}</figcaption>
      ) : null}
    </figure>
  );
  return (
    <div style={{ display: "grid", gap: "0.9rem", margin: "0 0 1.8rem" }}>
      {fig(first, "3 / 2")}
      {rest.length ? (
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(rest.length, 2)}, minmax(0, 1fr))`, gap: "0.9rem" }}>
          {rest.slice(0, 2).map((p) => fig(p, "4 / 5"))}
        </div>
      ) : null}
    </div>
  );
}
