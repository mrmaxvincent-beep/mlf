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
  const ridge = { y0: 214, step: 17, n: 10, amp: 15, seed: 5 };
  const fig = (k: number, x: number) => ridgeY(k, x, ridge.y0, ridge.step, ridge.amp, ridge.seed);
  // bờ trái và bờ phải của sông: hẹp ở chân trời, rộng dần khi tới gần
  const riverL = "M582 394 C600 424 470 452 500 490 S470 540 380 620";
  const riverR = "M618 394 C660 424 640 452 700 490 S800 540 860 620";
  const riverFill = `${riverL} L860 620 C800 540 760 528 700 490 C640 452 660 424 618 394 Z`;
  return (
    <svg viewBox="0 0 1200 560" preserveAspectRatio="xMidYMax slice" aria-hidden="true" style={{ display: "block", width: "100%", height: "100%" }}>
      <defs>
        <clipPath id="ps-hero-river">
          <path d={riverFill} />
        </clipPath>
        <clipPath id="ps-hero-fields">
          <path d={`M-60 394 H1260 V700 H-60 Z ${riverFill}`} clipRule="evenodd" />
        </clipPath>
        <clipPath id="ps-hero-clip">
          <rect x={-60} y={0} width={1320} height={392} />
        </clipPath>
      </defs>

      {/* nắng tròn */}
      <circle cx={880} cy={150} r={40} fill={C.silt} opacity={0.5} filter="url(#ps-wobble-s)" />

      {/* dải đồi sọc */}
      <g clipPath="url(#ps-hero-clip)">
        <g filter="url(#ps-wobble)">
          <Ridges x0={-60} x1={1260} y0={ridge.y0} step={ridge.step} n={ridge.n} amp={ridge.amp} seed={ridge.seed} bottom={700} />
        </g>
      </g>
      <Figure x={190} y={fig(2, 190) + 4} s={1.15} />
      <Figure x={520} y={fig(4, 520) + 4} s={1} flip />
      <Figure x={930} y={fig(3, 930) + 4} s={1.05} />

      {/* cánh đồng bao la hai bên, dòng sông chảy ở giữa và rộng dần về phía người xem */}
      <g clipPath="url(#ps-hero-fields)">
        <g filter="url(#ps-wobble)">
          <Ridges x0={-60} x1={1260} y0={398} step={30} n={7} amp={9} seed={21} bottom={700} colors={[C.leaf1, C.leaf2, C.leaf1, C.leaf2, C.leaf3, C.leaf2]} />
        </g>
      </g>

      <g filter="url(#ps-wobble)">
        {/* nhà nằm giữa ruộng, ruộng bọc quanh nhà */}
        <Patch d="M170 452 C190 430 300 426 350 440 C392 452 386 486 340 496 C280 506 180 500 170 452Z" fill={C.leaf3} />
        <Patch d="M860 470 C880 448 990 442 1050 456 C1096 468 1088 504 1040 514 C970 526 870 520 860 470Z" fill={C.leaf3} />
        {/* dòng sông */}
        <path d={riverFill} fill={C.white} />
        <path d={riverFill} fill={C.river} opacity={0.55} transform="translate(0 0)" />
        <path d={riverL} fill="none" stroke={C.deep} strokeWidth={2.6} strokeLinecap="round" strokeDasharray="0 4.4" opacity={0.45} />
        <path d={riverR} fill="none" stroke={C.deep} strokeWidth={2.6} strokeLinecap="round" strokeDasharray="0 4.4" opacity={0.45} />
      </g>
      <g clipPath="url(#ps-hero-river)">
        <g className="td6-flow" style={{ opacity: 0.9 }}>
          <Wave x={-200} y={430} len={1700} stroke={C.deep} opacity={0.22} />
          <Wave x={-160} y={470} len={1700} stroke={C.deep} opacity={0.22} />
          <Wave x={-220} y={515} len={1700} stroke={C.deep} opacity={0.22} />
        </g>
      </g>

      {/* nhà, cây, cọ trên ruộng */}
      <House x={262} y={470} s={1.15} />
      <Tree x={206} y={474} s={0.55} />
      <Tree x={330} y={478} s={0.5} fill={C.leaf5} />
      <House x={956} y={490} s={1.2} />
      <Tree x={900} y={494} s={0.55} />
      <Tree x={1020} y={498} s={0.5} fill={C.leaf5} />
      <Palm x={110} y={420} s={0.75} />
      <Palm x={1110} y={418} s={0.7} />

      <Grain w={1200} h={560} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Bốn tranh nhỏ cho bốn khúc sông                                      */
/* ------------------------------------------------------------------ */
const vb = "0 0 600 220";
const vignetteStyle = { display: "block", width: "100%", height: "auto", borderRadius: 6, background: C.paper } as const;

/** ngày 01 · theo dòng: sông Hậu trắng uốn quanh cù lao giữa các mảng màu nước. */
export function VignetteRiver() {
  const d = "M-30 118 C110 66 210 176 330 124 S520 70 640 120";
  return (
    <svg viewBox={vb} aria-hidden="true" style={vignetteStyle}>
      <g filter="url(#ps-wobble-s)">
        <Wash d="M-20 -10 L360 -10 C380 30 300 70 200 70 S40 46 -20 62Z" cx={150} cy={20} />
        <Wash d="M300 240 C320 190 420 170 520 196 S640 200 640 240Z" cx={500} cy={226} tones={[C.sage2, C.teal, C.deep]} />
        <Wash d="M-20 240 L-20 170 C60 160 130 180 190 214 L220 240Z" cx={60} cy={220} />
        <Wash d="M430 -10 L640 -10 L640 64 C580 40 480 46 440 20Z" cx={540} cy={20} tones={[C.sage2, C.teal, C.deep]} />
        <River d={d} w={22} />
        <path d="M262 118 C266 98 318 92 346 106 C372 118 360 142 322 144 C284 146 258 134 262 118Z" fill={C.leaf2} stroke={C.white} strokeWidth={4} />
        <path d="M262 118 C266 98 318 92 346 106 C372 118 360 142 322 144 C284 146 258 134 262 118Z" fill="none" stroke={C.leaf4} strokeWidth={2} strokeLinecap="round" strokeDasharray="0 4.2" opacity={0.7} />
      </g>
      <House x={304} y={118} s={0.8} />
      <Palm x={336} y={126} s={0.55} />
      <Palm x={276} y={130} s={0.45} />
      <g className="td6-flow">
        <Wave x={-200} y={82} len={1000} stroke={C.deep} opacity={0.28} />
        <Wave x={-160} y={160} len={1000} stroke={C.deep} opacity={0.28} />
      </g>
      <Grain w={600} h={220} />
    </svg>
  );
}

/** ngày 02 · bồi đắp: đồng ruộng ô vuông có nét gạch, nhà mái nâu, ao nước. */
export function VignettePlain() {
  return (
    <svg viewBox={vb} aria-hidden="true" style={vignetteStyle}>
      <g filter="url(#ps-wobble-s)">
        <rect x={-20} y={-20} width={650} height={260} fill={C.paper} />
        <Patch d="M-10 -10 L150 -10 L128 74 L-10 84Z" fill={C.leaf3} />
        <Patch d="M160 -10 L330 -10 L362 66 L142 78Z" fill={C.leaf2} />
        <Patch d="M340 -10 L500 -10 L506 56 L374 58Z" fill={C.leaf4} />
        <Patch d="M512 -10 L610 -10 L610 78 L526 68Z" fill={C.leaf3} />
        <Patch d="M-10 94 L116 88 L140 160 L-10 172Z" fill={C.leaf2} />
        <Patch d="M376 74 L520 78 L548 134 L364 126Z" fill={C.leaf1} />
        <Patch d="M-10 182 L162 170 L186 240 L-10 240Z" fill={C.leaf3} />
        <Patch d="M470 146 L610 140 L610 240 L446 240Z" fill={C.leaf2} />
        <Patch d="M196 176 L270 170 L290 240 L214 240Z" fill={C.leaf4} />
        {/* ao nước */}
        <path d="M206 130 C202 96 280 86 342 104 C384 116 374 160 320 166 C264 174 210 160 206 130Z" fill={C.river} stroke={C.white} strokeWidth={5} />
        <path d="M206 130 C202 96 280 86 342 104 C384 116 374 160 320 166 C264 174 210 160 206 130Z" fill="url(#ps-fleck)" opacity={0.7} />
      </g>
      <Tree x={74} y={134} s={0.9} />
      <Tree x={104} y={142} s={0.7} fill={C.leaf3} />
      <House x={168} y={74} s={0.9} />
      <House x={430} y={66} s={1} />
      <House x={554} y={132} s={0.85} />
      <Palm x={410} y={168} s={0.7} />
      <Grain w={600} h={220} />
    </svg>
  );
}

/** ngày 03 · lắng đọng: rừng tràm cây tròn đồng tâm, nước gợn vòng, bèo xanh. */
export function VignetteForest() {
  const treeXs = [50, 108, 176, 252, 332, 410, 486, 552];
  return (
    <svg viewBox={vb} aria-hidden="true" style={vignetteStyle}>
      <g filter="url(#ps-wobble-s)">
        <rect y={102} width={600} height={120} fill={C.river} />
        <rect y={102} width={600} height={120} fill={C.riverDeep} opacity={0.22} />
        {/* nước gợn vòng đồng tâm */}
        {[
          [120, 168, 56, 10], [300, 184, 80, 12], [470, 160, 60, 10],
        ].map(([cx, cy, rx, ry]) => (
          <g key={`${cx}-${cy}`} fill="none" stroke={C.white} strokeWidth={1.5} opacity={0.85}>
            <ellipse cx={cx} cy={cy} rx={rx} ry={ry} />
            <ellipse cx={cx} cy={cy} rx={rx * 0.7} ry={ry * 0.7} />
            <ellipse cx={cx} cy={cy} rx={rx * 0.4} ry={ry * 0.4} />
          </g>
        ))}
        <rect y={0} width={600} height={104} fill={C.mist} />
        <Ridges x0={-20} x1={620} y0={52} step={11} n={5} amp={7} seed={21} bottom={106} sw={2} />
      </g>
      {treeXs.map((x, i) => (
        <Tree key={x} x={x} y={112 + (i % 3) * 6} s={1 + (i % 4) * 0.18} fill={i % 2 ? C.leaf5 : C.deep} ring={C.sage} />
      ))}
      {[[90, 142], [150, 154], [220, 136], [350, 150], [430, 138], [520, 158], [300, 128]].map(([x, y]) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx={13} ry={3.5} fill={C.leaf3} opacity={0.9} />
      ))}
      <g className="td6-flow">
        <Wave x={-200} y={128} len={1000} stroke={C.deep} opacity={0.26} />
        <Wave x={-180} y={200} len={1000} stroke={C.deep} opacity={0.26} />
      </g>
      <Grain w={600} h={220} />
    </svg>
  );
}

/** ngày 04 · hoà điệu: núi nét mảnh, nắng sớm, đồi sọc, thốt nốt, người đi giữa đồng. */
export function VignetteMountain() {
  return (
    <svg viewBox={vb} aria-hidden="true" style={vignetteStyle}>
      <circle cx={470} cy={70} r={30} fill={C.silt} opacity={0.55} filter="url(#ps-wobble-s)" />
      <g filter="url(#ps-wobble-s)">
        <Mountain cx={190} base={138} w={200} h={110} n={7} />
        <Mountain cx={380} base={140} w={150} h={70} n={5} stroke={C.sage2} />
      </g>
      <g>
        <clipPath id="ps-vm-clip">
          <rect x={0} y={120} width={600} height={100} />
        </clipPath>
        <g clipPath="url(#ps-vm-clip)">
          <g filter="url(#ps-wobble-s)">
            <Ridges x0={-20} x1={620} y0={128} step={13} n={7} amp={7} seed={33} bottom={240} sw={2.2} />
          </g>
        </g>
      </g>
      <Palm x={70} y={150} s={0.8} />
      <Palm x={98} y={154} s={0.6} />
      <Palm x={430} y={152} s={0.7} />
      <Figure x={290} y={ridgeY(3, 290, 128, 13, 7, 33) + 3} s={0.7} />
      <g className="td6-flow">
        <Wave x={-200} y={118} len={1000} stroke={C.deep} opacity={0.2} />
      </g>
      <Grain w={600} h={220} />
    </svg>
  );
}
