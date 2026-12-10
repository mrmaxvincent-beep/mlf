import { Fragment } from "react";

type Stop = { name: string; note: string; day: string; km: number };

const ROW = 92;
const W = 64;

/** Cung đường vẽ bằng nét bút mực: các điểm dừng nối nhau bằng một đường uốn, giữa hai điểm ghi quãng đường. */
export function RouteMap({ stops, total }: { stops: Stop[]; total: number }) {
  const xs = stops.map((_, i) => (i % 2 === 0 ? 18 : 46));
  const ys = stops.map((_, i) => 24 + i * ROW);
  const h = ys[ys.length - 1] + 36;
  let d = `M${xs[0]} ${ys[0]}`;
  for (let i = 1; i < stops.length; i++) {
    const my = (ys[i - 1] + ys[i]) / 2;
    d += ` C${xs[i - 1]} ${my} ${xs[i]} ${my} ${xs[i]} ${ys[i]}`;
  }
  return (
    <div style={{ position: "relative", height: h }}>
      <svg aria-hidden="true" width={W} height={h} viewBox={`0 0 ${W} ${h}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <path d={d} fill="none" stroke="var(--color-ink)" strokeWidth={1.5} strokeLinecap="round" opacity={0.85} />
        <path d={d} fill="none" stroke="var(--color-ink)" strokeWidth={1} strokeLinecap="round" opacity={0.35} transform="translate(5 0)" />
        {stops.map((s, i) => (
          <circle key={i} cx={xs[i]} cy={ys[i]} r={5} fill="var(--color-cotton)" stroke="var(--color-ink)" strokeWidth={1.6} />
        ))}
      </svg>
      {stops.map((s, i) => (
        <Fragment key={i}>
          <div style={{ position: "absolute", left: W + 14, top: ys[i] - 14, right: 0 }}>
            <span style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "1.25rem", lineHeight: 1.2, color: "var(--color-ink)" }}>{s.name}</span>
            <span style={{ display: "block", fontFamily: "var(--font-sans)", fontSize: "0.84rem", lineHeight: 1.5, color: "var(--color-stone)" }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.66rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--color-cham-dem)", marginRight: "0.6rem" }}>{s.day}</span>
              {s.note}
            </span>
          </div>
          {s.km > 0 ? (
            <span
              style={{
                position: "absolute",
                left: W + 14,
                top: ys[i] + ROW / 2 - 4,
                fontFamily: "var(--font-mono)",
                fontSize: "0.7rem",
                letterSpacing: "0.08em",
                color: "var(--color-stone)",
              }}
            >
              ↓ khoảng {s.km} km
            </span>
          ) : null}
        </Fragment>
      ))}
      <span style={{ position: "absolute", left: W + 14, bottom: -34, fontFamily: "var(--font-mono)", fontSize: "0.68rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--color-ink)" }}>
        cả chuyến khoảng {total} km
      </span>
    </div>
  );
}
