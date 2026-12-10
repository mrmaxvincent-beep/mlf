/**
 * Tranh minh hoạ cho tuần-du 06 · điệu hoà phù sa, vẽ bằng SVG thuần theo bộ ảnh tham khảo:
 *  - dải đồi sọc xanh có khe trắng và dáng người nhỏ (kiểu tranh poster mùa gặt),
 *  - mảng màu nước đồng tâm, rìa chấm li ti, dòng sông trắng uốn lượn,
 *  - ruộng ô vuông có nét gạch, nhà nhỏ, ao nước,
 *  - nền giấy có hạt, nét hơi run như vẽ tay.
 * Phải render <PhuSaDefs /> một lần trong trang để các bộ lọc và mẫu gạch dùng chung.
 */

const C = {
  paper: "#f6f2e7",
  white: "#fbf9f2",
  mist: "#e3ebe3",
  sage: "#bcd6c6",
  sage2: "#92bfae",
  teal: "#5fa191",
  deep: "#2f7a72",
  leaf1: "#cfe2bd",
  leaf2: "#a3cc88",
  leaf3: "#6aa956",
  leaf4: "#3d8a4a",
  leaf5: "#256c3c",
  lemon: "#ece9b8",
  river: "#bfe0e8",
  riverDeep: "#86bfd0",
  silt: "#e6b998",
  roof: "#6b4a38",
  ink: "#4a463d",
};

/* ---------- số ngẫu nhiên cố định (để SSR và client giống nhau) ---------- */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function PhuSaDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}>
      <defs>
        {/* nét run như vẽ tay */}
        <filter id="ps-wobble" x="-4%" y="-4%" width="108%" height="108%">
          <feTurbulence type="fractalNoise" baseFrequency="0.016" numOctaves="2" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        {/* run nhẹ hơn cho tranh nhỏ */}
        <filter id="ps-wobble-s" x="-4%" y="-4%" width="108%" height="108%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="9" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        {/* như ps-wobble-s nhưng vùng lọc rộng hơn, để nét sông dày không bị cắt */}
        <filter id="ps-wobble-w" x="-10%" y="-120%" width="120%" height="340%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="9" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        {/* hạt giấy */}
        <filter id="ps-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="12" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.36  0 0 0 0 0.33  0 0 0 0 0.26  0 0 0 0.9 -0.34" />
        </filter>
        {/* nét gạch đứng trên ruộng */}
        <pattern id="ps-hatch" width="7" height="10" patternUnits="userSpaceOnUse">
          <path d="M2 1 L2 8 M5.5 3 L5.5 9.5" stroke="#2f7a3a" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" fill="none" />
        </pattern>
        <pattern id="ps-fleck" width="23" height="19" patternUnits="userSpaceOnUse">
          <path d="M3 4 l4 -1 l-1 3z M14 12 l3 -2 l1 3z M9 16 l3 0 l-1 2z" fill="#fbf9f2" opacity="0.8" />
        </pattern>
      </defs>
    </svg>
  );
}

/** Lớp hạt giấy phủ lên cả bức tranh. */
function Grain({ w, h }: { w: number; h: number }) {
  return <rect width={w} height={h} filter="url(#ps-grain)" style={{ mixBlendMode: "multiply" }} opacity={0.16} />;
}

/* ------------------------------------------------------------------ */
/* Dải đồi sọc: nhiều lớp sóng xếp chồng, ngăn nhau bằng khe trắng       */
/* ------------------------------------------------------------------ */
const bandColors = [C.leaf1, C.leaf2, C.leaf3, C.leaf4, C.leaf5];

function ridgeParams(k: number, seed: number) {
  const r = rng(seed + k * 13);
  return { per: 130 + r() * 110, ph: r() * 6.28, ph2: r() * 6.28 };
}
function ridgeY(k: number, x: number, y0: number, step: number, amp: number, seed: number) {
  const { per, ph, ph2 } = ridgeParams(k, seed);
  return y0 + k * step + amp * Math.sin(x / per + ph) + amp * 0.45 * Math.sin(x / (per * 0.42) + ph2);
}

function Ridges({ x0, x1, y0, step, n, amp, seed, bottom, stroke = C.white, sw = 2.4, colors = bandColors }: { x0: number; x1: number; y0: number; step: number; n: number; amp: number; seed: number; bottom: number; stroke?: string; sw?: number; colors?: string[] }) {
  return (
    <g>
      {Array.from({ length: n }, (_, k) => {
        let d = `M${x0} ${ridgeY(k, x0, y0, step, amp, seed).toFixed(1)}`;
        for (let x = x0 + 10; x <= x1; x += 10) d += ` L${x} ${ridgeY(k, x, y0, step, amp, seed).toFixed(1)}`;
        d += ` L${x1} ${bottom} L${x0} ${bottom} Z`;
        const fill = colors[Math.min(colors.length - 1, Math.floor((k / n) * colors.length))];
        return <path key={k} d={d} fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />;
      })}
    </g>
  );
}

/** Người nhỏ màu trắng đội nón lá, đang cúi làm đồng. */
function Figure({ x, y, s = 1, flip = false }: { x: number; y: number; s?: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={C.white} strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d="M-9 -31 L0 -41 L9 -31 Z" fill={C.white} stroke="none" />
      <circle cx={0} cy={-26} r={3.6} fill={C.white} stroke="none" />
      <path d="M0 -22 L1 -10" />
      <path d="M1 -10 L-5 0 M1 -10 L6 0" />
      <path d="M0 -20 L11 -15 L16 -4" />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Mảng màu nước đồng tâm, rìa chấm li ti (ảnh dòng sông màu nước)       */
/* ------------------------------------------------------------------ */
function Wash({ d, cx, cy, tones = [C.sage, C.sage2, C.teal], edge = C.deep }: { d: string; cx: number; cy: number; tones?: string[]; edge?: string }) {
  const scales = [1, 0.8, 0.58];
  return (
    <g>
      {scales.map((s, i) => (
        <path
          key={i}
          d={d}
          fill={tones[i] ?? tones[tones.length - 1]}
          opacity={i === 0 ? 0.85 : 0.6}
          transform={`translate(${cx} ${cy}) scale(${s}) translate(${-cx} ${-cy})`}
        />
      ))}
      {/* rìa chấm li ti */}
      <path d={d} fill="none" stroke={edge} strokeWidth={2.8} strokeLinecap="round" strokeDasharray="0 4.2" opacity={0.55} />
      <path d={d} fill="none" stroke={edge} strokeWidth={1.8} strokeLinecap="round" strokeDasharray="0 7" opacity={0.4} transform={`translate(${cx} ${cy}) scale(0.9) translate(${-cx} ${-cy})`} />
    </g>
  );
}

/** Dòng sông trắng uốn lượn nằm trên các mảng màu. */
function River({ d, w = 16 }: { d: string; w?: number }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={C.sage2} strokeWidth={w + 8} opacity={0.35} />
      <path d={d} stroke={C.white} strokeWidth={w} />
      <path d={d} stroke={C.river} strokeWidth={w * 0.35} opacity={0.8} />
    </g>
  );
}

/** Dải sóng gợn nhỏ; chu kỳ 20px nên trôi ngang 200px là khớp nhịp. */
function Wave({ x, y, len = 240, stroke = C.deep, opacity = 0.5 }: { x: number; y: number; len?: number; stroke?: string; opacity?: number }) {
  const n = Math.round(len / 10);
  return <path d={`M${x} ${y} q5 -4 10 0${" t10 0".repeat(n - 1)}`} fill="none" stroke={stroke} strokeWidth={1.3} strokeLinecap="round" opacity={opacity} />;
}

function Palm({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={C.ink} strokeLinecap="round" opacity={0.75}>
      <path d="M0 0 L2 -44" strokeWidth={2.2} />
      <path d="M2 -44 q-14 0 -20 9 M2 -44 q13 -3 20 6 M2 -44 q-9 -10 -18 -8 M2 -44 q8 -11 17 -9 M2 -44 q-1 -12 -3 -16" strokeWidth={1.6} />
    </g>
  );
}

function House({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <rect x={-10} y={-10} width={20} height={10} fill={C.white} stroke={C.ink} strokeWidth={1.2} />
      <path d="M-13 -10 L0 -21 L13 -10 Z" fill={C.roof} stroke={C.ink} strokeWidth={1.2} />
      <rect x={-2.5} y={-7} width={5} height={7} fill={C.sage2} />
    </g>
  );
}

/** Cây tròn có các vòng đồng tâm. */
function Tree({ x, y, s = 1, fill = C.leaf4, ring = C.leaf2 }: { x: number; y: number; s?: number; fill?: string; ring?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 L0 -9" stroke={C.ink} strokeWidth={1.6} opacity={0.6} />
      <circle cx={0} cy={-19} r={12} fill={fill} />
      <circle cx={0} cy={-19} r={8} fill="none" stroke={ring} strokeWidth={1.2} opacity={0.8} />
      <circle cx={0} cy={-19} r={4} fill="none" stroke={ring} strokeWidth={1.2} opacity={0.8} />
    </g>
  );
}

/** Núi nét mảnh nhiều lớp. */
function Mountain({ cx, base, w, h, n = 6, stroke = C.leaf3, sw = 2 }: { cx: number; base: number; w: number; h: number; n?: number; stroke?: string; sw?: number }) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const f = 1 - (i / n) * 0.8;
        const wi = w * f;
        const hi = h * f;
        const d = `M${cx - wi} ${base} C${cx - wi * 0.6} ${base - hi * 0.12} ${cx - wi * 0.28} ${base - hi} ${cx} ${base - hi} S${cx + wi * 0.6} ${base - hi * 0.14} ${cx + wi} ${base}`;
        return <path key={i} d={d} fill={i === 0 ? C.leaf1 : "none"} fillOpacity={0.5} stroke={stroke} strokeWidth={sw} strokeLinecap="round" opacity={0.95 - i * 0.07} />;
      })}
    </g>
  );
}

function Patch({ d, fill, hatch = true }: { d: string; fill: string; hatch?: boolean }) {
  return (
    <g>
      <path d={d} fill={fill} />
      {hatch ? <path d={d} fill="url(#ps-hatch)" /> : null}
      <path d={d} fill="none" stroke={C.white} strokeWidth={6} strokeLinejoin="round" />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* HERO                                                                 */
/* ------------------------------------------------------------------ */
export function HeroScene() {
  // một hệ dải ruộng liền mạch từ xa tới gần; sông chảy ngang, song song với các dải ruộng
  const ridge = { y0: 214, step: 17, n: 20, amp: 15, seed: 5 };
  const fig = (k: number, x: number) => ridgeY(k, x, ridge.y0, ridge.step, ridge.amp, ridge.seed);
  const colors = [C.leaf1, C.leaf1, C.leaf2, C.leaf2, C.leaf3, C.leaf3, C.leaf4, C.leaf4, C.leaf5, C.leaf5, C.leaf4, C.leaf3, C.leaf4, C.leaf3, C.leaf2, C.leaf3, C.leaf2, C.leaf1, C.leaf2, C.leaf1];
  const riverD = "M-330 450 C-120 414 60 482 300 452 S640 414 860 456 S1250 490 1530 444";
  return (
    <svg viewBox="-300 0 1800 560" preserveAspectRatio="xMidYMax slice" aria-hidden="true" style={{ display: "block", width: "100%", height: "100%" }}>
      {/* nắng tròn */}
      <circle cx={880} cy={150} r={40} fill={C.silt} opacity={0.5} filter="url(#ps-wobble-s)" />

      {/* dải ruộng nhiều lớp, từ xa tới gần */}
      <g filter="url(#ps-wobble)">
        <Ridges x0={-330} x1={1530} y0={ridge.y0} step={ridge.step} n={ridge.n} amp={ridge.amp} seed={ridge.seed} bottom={720} colors={colors} />
      </g>
      <Figure x={190} y={fig(2, 190) + 4} s={1.15} />
      <Figure x={520} y={fig(4, 520) + 4} s={1} flip />
      <Figure x={930} y={fig(3, 930) + 4} s={1.05} />

      {/* dòng sông ngang, uốn nhẹ giữa hai miền ruộng */}
      <g filter="url(#ps-wobble)">
        <River d={riverD} w={26} />
        <path className="td6-rflow" d={riverD} fill="none" stroke={C.white} strokeWidth={1.6} strokeLinecap="round" opacity={0.9} />
      </g>

      {/* nhà và cọ đứng thẳng trên dải ruộng, hai bên bờ */}
      <House x={300} y={426} s={1.15} />
      <House x={1010} y={506} s={1.2} />
      <Palm x={110} y={430} s={0.75} />
      <Palm x={1180} y={426} s={0.7} />
      <Palm x={560} y={512} s={0.7} />

      <g transform="translate(-300 0)">
        <Grain w={1800} h={560} />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Bốn tranh nhỏ cho bốn khúc sông                                      */
/* ------------------------------------------------------------------ */
const vb = "0 0 600 220";
const vignetteStyle = { display: "block", width: "100%", height: "auto", borderRadius: 6, background: C.paper } as const;

/** hệ dải ruộng của tranh nhỏ: nhiều lớp xếp từ xa tới gần, ngăn nhau bằng khe trắng như ở hero. */
function Strata({ y0, step, n, amp, seed, colors }: { y0: number; step: number; n: number; amp: number; seed: number; colors: string[] }) {
  return (
    <g filter="url(#ps-wobble-s)">
      <Ridges x0={-30} x1={630} y0={y0} step={step} n={n} amp={amp} seed={seed} bottom={260} sw={2} colors={colors} />
    </g>
  );
}

/** dòng sông ngang uốn nhẹ, đặt trên hệ dải ruộng. */
function Stream({ d, w, flow = true }: { d: string; w: number; flow?: boolean }) {
  return (
    <g filter="url(#ps-wobble-w)">
      {/* bờ trắng mảnh, còn lại là nước xanh; giữa sông đậm hơn một chút */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={d} stroke={C.white} strokeWidth={w + 5} />
        <path d={d} stroke={C.river} strokeWidth={w} />
        <path d={d} stroke={C.riverDeep} strokeWidth={w * 0.45} opacity={0.35} />
      </g>
      {flow ? <path className="td6-rflow" d={d} fill="none" stroke={C.white} strokeWidth={1.4} strokeLinecap="round" opacity={0.9} /> : null}
    </g>
  );
}

/** ngày 01 · theo dòng: sông Hậu rộng chảy ngang giữa hai miền ruộng; giữa sông là cù lao, một ốc đảo xanh có nước ôm quanh. */
export function VignetteRiver() {
  const d = "M-30 146 C110 118 200 176 330 148 S520 120 640 150";
  const isle = "M284 150 C288 139 316 136 336 138 C358 139 376 143 378 150 C375 159 356 163 332 163 C310 163 288 160 284 150Z";
  return (
    <svg viewBox={vb} aria-hidden="true" style={vignetteStyle}>
      <circle cx={470} cy={42} r={22} fill={C.silt} opacity={0.5} filter="url(#ps-wobble-s)" />
      <Strata y0={78} step={10} n={14} amp={6} seed={7} colors={[C.leaf1, C.leaf1, C.leaf2, C.leaf2, C.leaf3, C.leaf3, C.leaf4, C.leaf3, C.leaf2, C.leaf3, C.leaf2, C.leaf1, C.leaf2, C.leaf1]} />
      <Stream d={d} w={64} />
      {/* cù lao: dải đất nổi giữa sông, nước chảy ôm hai bên */}
      <g filter="url(#ps-wobble-s)" transform="rotate(-10 331 150)">
        <path d={isle} fill={C.leaf2} stroke={C.white} strokeWidth={3.4} strokeLinejoin="round" />
        <path d={isle} fill={C.leaf3} transform="translate(331 150) scale(0.84 0.7) translate(-331 -150)" stroke={C.white} strokeWidth={1.8} />
        <path d={isle} fill={C.leaf4} transform="translate(331 150) scale(0.56 0.42) translate(-331 -150)" stroke={C.white} strokeWidth={1.4} />
      </g>
      <House x={324} y={153} s={0.55} />
      <Tree x={300} y={156} s={0.32} />
      <Palm x={352} y={157} s={0.38} />
      <Figure x={90} y={ridgeY(3, 90, 78, 10, 6, 7) + 3} s={0.7} />
      <Grain w={600} h={220} />
    </svg>
  );
}

/** nhà nhìn từ trên xuống: mái nâu, vách trắng lộ một cạnh, cửa nhỏ màu vàng. */
function TopHouse({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} strokeLinejoin="round">
      <rect x={-15} y={-9} width={30} height={19} fill={C.white} />
      <rect x={-15} y={-9} width={30} height={13} fill={C.roof} />
      <path d="M-15 -2.5 L15 -2.5" stroke="#8d6a54" strokeWidth={1.2} />
      <rect x={-2} y={5} width={3.6} height={5} fill={C.lemon} />
    </g>
  );
}

/** cây nhìn từ trên xuống: tán tròn có vòng đồng tâm và vài quả. */
function TopTree({ x, y, s = 1, fill = C.leaf4 }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r={13} fill={fill} stroke={C.white} strokeWidth={2.4} />
      <circle r={8.5} fill="none" stroke={C.leaf2} strokeWidth={1.1} opacity={0.8} />
      {[[-5, -4], [4, -6], [6, 3], [-3, 6], [0, 0]].map(([dx, dy]) => (
        <circle key={`${dx}${dy}`} cx={dx} cy={dy} r={1.5} fill={C.silt} />
      ))}
    </g>
  );
}

/** chùa nhìn từ trên xuống: các tầng mái vuông thu nhỏ dần, xoay nhẹ, đặt trên sân trắng. */
function TopPagoda({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <rect x={-26} y={-26} width={52} height={52} fill={C.roof} stroke={C.white} strokeWidth={2} />
      <rect x={-19} y={-19} width={38} height={38} fill="#8d6a54" stroke={C.white} strokeWidth={1.4} />
      <rect x={-12} y={-12} width={24} height={24} fill={C.roof} stroke={C.white} strokeWidth={1.2} />
      <rect x={-5} y={-5} width={10} height={10} fill={C.white} />
      <path d="M-26 -26 L26 26 M26 -26 L-26 26" stroke="#8d6a54" strokeWidth={0.9} opacity={0.7} />
    </g>
  );
}

/** ngày 02 · bồi đắp: nhìn từ trên xuống, đồng bằng ghép từ những thửa ruộng có nét gạch, đường làng trắng, nhà, chùa giữa sân cây, một dòng sông uốn ngang và ao nước. */
export function VignettePlain() {
  const river = "M-20 114 C90 98 170 142 292 124 S486 86 620 106";
  return (
    <svg viewBox={vb} aria-hidden="true" style={vignetteStyle}>
      <g filter="url(#ps-wobble-s)">
        <rect x={-20} y={-20} width={650} height={260} fill={C.white} />
        {/* hàng trên */}
        <Patch d="M-10 -10 L120 -10 L112 66 L-10 74Z" fill={C.leaf3} />
        <Patch d="M120 -10 L230 -10 L244 60 L112 66Z" fill={C.leaf2} />
        <Patch d="M230 -10 L340 -10 L350 50 L244 60Z" fill={C.leaf4} />
        <Patch d="M340 -10 L470 -10 L462 62 L350 50Z" fill={C.leaf2} />
        <Patch d="M470 -10 L610 -10 L610 72 L462 62Z" fill={C.leaf3} />
        {/* hàng giữa */}
        <Patch d="M-10 74 L112 66 L130 130 L-10 138Z" fill={C.leaf2} />
        <Patch d="M112 66 L244 60 L262 126 L130 130Z" fill={C.leaf3} />
        <Patch d="M244 60 L350 50 L372 120 L262 126Z" fill={C.leaf1} />
        <Patch d="M350 50 L462 62 L480 118 L372 120Z" fill={C.leaf4} />
        <Patch d="M462 62 L610 72 L610 132 L480 118Z" fill={C.leaf2} />
        {/* hàng dưới */}
        <Patch d="M-10 138 L130 130 L150 230 L-10 230Z" fill={C.leaf3} />
        <Patch d="M130 130 L262 126 L280 230 L150 230Z" fill={C.leaf2} />
        <Patch d="M262 126 L372 120 L396 230 L280 230Z" fill={C.leaf4} />
        <Patch d="M372 120 L480 118 L500 230 L396 230Z" fill={C.leaf3} />
        <Patch d="M480 118 L610 132 L610 230 L500 230Z" fill={C.leaf1} />
        {/* hạt trắng li ti như tranh in */}
        <path d="M-10 74 L112 66 L130 130 L-10 138Z M372 120 L480 118 L500 230 L396 230Z M150 230 L280 230 L262 126 L130 130Z" fill="url(#ps-fleck)" opacity={0.55} />
        {/* ao nước */}
        <path d="M512 160 C528 146 574 148 592 160 C608 172 596 200 560 204 C528 208 500 190 512 160Z" fill={C.river} stroke={C.white} strokeWidth={4} />
        <path d="M512 160 C528 146 574 148 592 160 C608 172 596 200 560 204 C528 208 500 190 512 160Z" fill="url(#ps-fleck)" opacity={0.8} />
        {/* sân trắng quanh chùa */}
        <ellipse cx={300} cy={92} rx={64} ry={46} fill={C.white} />
      </g>
      <Stream d={river} w={16} />
      {/* chùa giữa vòng cây */}
      <TopPagoda x={300} y={90} s={0.78} />
      <TopTree x={252} y={70} s={0.8} />
      <TopTree x={256} y={112} s={0.7} fill={C.leaf5} />
      <TopTree x={346} y={68} s={0.75} fill={C.leaf5} />
      <TopTree x={350} y={110} s={0.85} />
      <TopTree x={300} y={44} s={0.7} />
      {/* nhà dọc theo đường làng */}
      <TopHouse x={58} y={36} s={1} rot={-4} />
      <TopHouse x={176} y={32} s={0.85} rot={3} />
      <TopHouse x={540} y={34} s={1} rot={4} />
      <TopHouse x={80} y={176} s={0.95} rot={-3} />
      <TopHouse x={214} y={176} s={0.85} rot={2} />
      <TopHouse x={440} y={172} s={0.9} rot={-2} />
      <Grain w={600} h={220} />
    </svg>
  );
}

/** cây tràm nhìn ngang: thân mảnh đứng trong nước, tán tròn đồng tâm, bóng đổ mờ phía dưới. */
function Melaleuca({ x, base, h, r, fill = C.leaf5, reflect = true }: { x: number; base: number; h: number; r: number; fill?: string; reflect?: boolean }) {
  const top = base - h;
  return (
    <g>
      {reflect ? (
        <>
          <path d={`M${x} ${base} L${x} ${base + h * 0.55}`} stroke={C.riverDeep} strokeWidth={1.4} opacity={0.35} />
          <ellipse cx={x} cy={base + h * 0.55 + r * 0.3} rx={r * 0.95} ry={r * 0.5} fill={C.riverDeep} opacity={0.22} />
        </>
      ) : (
        <ellipse cx={x} cy={base + 1} rx={r * 0.8} ry={Math.max(1.6, r * 0.2)} fill={C.ink} opacity={0.18} />
      )}
      {/* thân và tán */}
      <path d={`M${x} ${base} L${x} ${top + r * 0.7}`} stroke={C.ink} strokeWidth={Math.max(1.4, r * 0.14)} strokeLinecap="round" opacity={0.7} />
      <circle cx={x} cy={top} r={r} fill={fill} stroke={C.white} strokeWidth={1.6} />
      <circle cx={x} cy={top} r={r * 0.66} fill="none" stroke={C.leaf2} strokeWidth={1.1} opacity={0.75} />
      <circle cx={x} cy={top} r={r * 0.32} fill="none" stroke={C.leaf2} strokeWidth={1.1} opacity={0.75} />
    </g>
  );
}

/** ngày 03 · lắng đọng: rừng tràm mọc dày trên hai bờ đất, giữa là lạch nước rộng dần về phía người xem; cây chỉ mọc trên đất, xuồng ba lá đi giữa lạch. */
export function VignetteForest() {
  // mép lạch ở độ sâu y (luật xa gần): hẹp ở chân trời, rộng dần khi xuống thấp
  const left = (y: number) => 288 - (y - 106) * 1.05;
  const right = (y: number) => 312 + (y - 106) * 1.15;
  const rows = [112, 122, 134, 148, 164, 182, 202];
  const trees: { x: number; base: number; h: number; r: number; fill: string }[] = [];
  rows.forEach((y, j) => {
    const t = (y - 110) / 96;
    const h = 28 + t * 72;
    const r = 7.5 + t * 14;
    const gap = r * 2 + 3;
    const fills = [C.leaf5, C.deep, C.leaf4];
    let k = 0;
    for (let x = r + (j % 2) * gap * 0.5; x < left(y) - r - 6; x += gap, k++) trees.push({ x, base: y, h, r, fill: fills[(k + j) % 3] });
    for (let x = 600 - r - (j % 2) * gap * 0.5; x > right(y) + r + 6; x -= gap, k++) trees.push({ x, base: y, h, r, fill: fills[(k + j + 1) % 3] });
  });
  const channel = `M${left(106)} 106 L${right(106)} 106 L${right(236)} 236 L${left(236)} 236Z`;
  const bem: [number, number, number][] = [[250, 150, 14], [330, 178, 18], [400, 158, 12], [220, 196, 16]];
  return (
    <svg viewBox={vb} aria-hidden="true" style={vignetteStyle}>
      {/* sương mờ và khối tán rừng xa */}
      <rect width={600} height={112} fill={C.mist} />
      <g filter="url(#ps-wobble-s)">
        <Ridges x0={-30} x1={630} y0={74} step={7} n={5} amp={5} seed={41} bottom={116} sw={1.6} colors={[C.sage2, C.leaf3, C.leaf4, C.leaf5, C.deep]} />
      </g>
      {/* đất hai bờ và lạch nước ở giữa */}
      <g filter="url(#ps-wobble-s)">
        <rect x={-20} y={108} width={650} height={130} fill={C.leaf3} />
        <rect x={-20} y={108} width={650} height={130} fill="url(#ps-hatch)" opacity={0.8} />
        <path d={channel} fill={C.river} stroke={C.white} strokeWidth={3.4} strokeLinejoin="round" />
        <path d={channel} fill={C.riverDeep} opacity={0.3} transform="translate(300 170) scale(0.7 1) translate(-300 -170)" />
        {bem.map(([x, y, w]) => (
          <g key={`b${x}`}>
            <ellipse cx={x} cy={y} rx={w} ry={w * 0.26} fill={C.leaf2} />
            <ellipse cx={x} cy={y} rx={w} ry={w * 0.26} fill="url(#ps-fleck)" opacity={0.8} />
          </g>
        ))}
      </g>
      {/* tràm mọc trên đất, hàng xa vẽ trước, hàng gần vẽ sau */}
      {trees.map((t, i) => (
        <Melaleuca key={i} x={t.x} base={t.base} h={t.h} r={t.r} fill={t.fill} reflect={false} />
      ))}
      {/* xuồng ba lá đi giữa lạch */}
      <g>
        <path d="M262 190 Q300 204 338 190 L331 199 Q300 209 269 199Z" fill={C.roof} stroke={C.white} strokeWidth={1.6} strokeLinejoin="round" />
        <Figure x={300} y={193} s={0.85} />
        <path d="M314 192 L342 213" stroke={C.ink} strokeWidth={1.6} strokeLinecap="round" opacity={0.7} />
      </g>
      <g className="td6-flow">
        <Wave x={-200} y={212} len={900} stroke={C.white} opacity={0.45} />
        <Wave x={-180} y={166} len={900} stroke={C.white} opacity={0.3} />
      </g>
      <Grain w={600} h={220} />
    </svg>
  );
}

/** thốt nốt: thân thẳng cao hơi phình, tán lá quạt xoè tròn trên đỉnh, vài chùm quả nâu. */
function SugarPalm({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const top = -66;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" strokeLinecap="round">
      <path d={`M0 0 C1.6 -22 -1.2 -44 0 ${top}`} stroke={C.ink} strokeWidth={3} opacity={0.78} />
      {[-165, -140, -115, -90, -65, -40, -15].map((deg) => {
        const r = (deg * Math.PI) / 180;
        const ex = Math.cos(r) * 21;
        const ey = top + Math.sin(r) * 15;
        return <path key={deg} d={`M0 ${top} Q${ex * 0.55} ${top + Math.sin(r) * 15 - 6} ${ex} ${ey}`} stroke={C.leaf5} strokeWidth={2.6} />;
      })}
      <circle cx={-3} cy={top + 3} r={2.4} fill={C.roof} stroke="none" />
      <circle cx={3} cy={top + 4} r={2.4} fill={C.roof} stroke="none" />
    </g>
  );
}

/** [hàng ruộng (k), cỡ, các vị trí x] của các hàng thốt nốt trong tranh ngày 04. */
const palmRows: [number, number, number[]][] = [
  [1, 0.42, [22, 66, 110, 154, 198, 242, 286, 330, 374, 418, 462, 506, 550, 594]],
  [3, 0.62, [44, 106, 168, 230, 292, 354, 416, 478, 540]],
  [6, 0.9, [76, 196, 316, 436, 556]],
];

/** ngày 04 · hoà điệu: núi nét mảnh, nắng sớm, dải ruộng chân núi, thốt nốt và người đi giữa đồng. */
export function VignetteMountain() {
  const d = "M-30 208 C100 194 200 216 320 204 S520 194 640 210";
  return (
    <svg viewBox={vb} aria-hidden="true" style={vignetteStyle}>
      <circle cx={474} cy={62} r={26} fill={C.silt} opacity={0.55} filter="url(#ps-wobble-s)" />
      <g filter="url(#ps-wobble-s)">
        <Mountain cx={190} base={116} w={210} h={100} n={7} />
        <Mountain cx={390} base={118} w={150} h={64} n={5} stroke={C.sage2} />
      </g>
      <Strata y0={112} step={10} n={11} amp={6} seed={33} colors={[C.leaf1, C.leaf1, C.leaf2, C.leaf2, C.leaf3, C.leaf3, C.leaf4, C.leaf3, C.leaf2, C.leaf3, C.leaf2]} />
      <Stream d={d} w={12} />
      {/* hàng thốt nốt chạy dọc cánh đồng: lớp xa nhỏ và dày, lớp gần to và thưa */}
      {palmRows.map(([k, sc, xs]) =>
        xs.map((x) => <SugarPalm key={`${k}-${x}`} x={x} y={ridgeY(k, x, 112, 10, 6, 33) + 4} s={sc} />),
      )}
      <Grain w={600} h={220} />
    </svg>
  );
}
