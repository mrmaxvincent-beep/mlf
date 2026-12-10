/**
 * Tranh minh hoạ cho tuần-du 06 · điệu hoà phù sa.
 * Ngôn ngữ: đồi/núi bằng đường đồng mức, cánh đồng ô vuông cách nhau bằng khe trắng,
 * sông xanh nhạt uốn lượn, nhà nhỏ và nắng tròn. Toàn bộ là SVG thuần, không ảnh.
 */

const C = {
  cream: "#f8f5ec",
  sage: "#d3e3d0",
  sage2: "#aecab8",
  jade: "#5f9a8a",
  deep: "#3f7a72",
  leaf: "#6fa05a",
  moss: "#b9d17f",
  lemon: "#e9edba",
  river: "#bfe1ea",
  riverDeep: "#8cc4d4",
  silt: "#e8bd9c",
  ink: "#4a463d",
};

/** Núi nhiều lớp đường đồng mức. */
function Mountain({ cx, base, w, h, n = 6, fill = C.sage, stroke = C.leaf, sw = 1.6 }: { cx: number; base: number; w: number; h: number; n?: number; fill?: string; stroke?: string; sw?: number }) {
  const shape = (i: number) => {
    const f = 1 - (i / n) * 0.82;
    const wi = w * f;
    const hi = h * f;
    return `M${cx - wi} ${base} C${cx - wi * 0.6} ${base - hi * 0.12} ${cx - wi * 0.28} ${base - hi} ${cx} ${base - hi} S${cx + wi * 0.6} ${base - hi * 0.14} ${cx + wi} ${base}`;
  };
  return (
    <g>
      <path d={`${shape(0)} Z`} fill={fill} />
      {Array.from({ length: n }, (_, i) => (
        <path key={i} d={shape(i)} fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" opacity={0.9 - i * 0.07} />
      ))}
    </g>
  );
}

/** Dải sóng gợn nhỏ; chu kỳ 20px nên trôi ngang 200px là khớp nhịp. */
function Wave({ x, y, len = 240, stroke = C.deep, opacity = 0.5 }: { x: number; y: number; len?: number; stroke?: string; opacity?: number }) {
  const n = Math.round(len / 10);
  return <path d={`M${x} ${y} q5 -4 10 0${" t10 0".repeat(n - 1)}`} fill="none" stroke={stroke} strokeWidth={1.2} strokeLinecap="round" opacity={opacity} />;
}

function Palm({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={C.ink} strokeLinecap="round" opacity={0.7}>
      <path d="M0 0 L2 -44" strokeWidth={2.2} />
      <path d="M2 -44 q-14 0 -20 9 M2 -44 q13 -3 20 6 M2 -44 q-9 -10 -18 -8 M2 -44 q8 -11 17 -9 M2 -44 q-1 -12 -3 -16" strokeWidth={1.6} />
    </g>
  );
}

function House({ x, y, s = 1, roof = C.ink }: { x: number; y: number; s?: number; roof?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={C.ink} strokeWidth={1.3} strokeLinejoin="round" opacity={0.85}>
      <rect x={-9} y={-9} width={18} height={9} fill={C.cream} />
      <path d="M-12 -9 L0 -19 L12 -9 Z" fill={roof} opacity={0.85} />
      <rect x={-2} y={-6} width={4} height={6} fill={C.sage2} stroke="none" />
    </g>
  );
}

/** Một khóm cây tròn. */
function Tree({ x, y, s = 1, fill = C.leaf }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 L0 -10" stroke={C.ink} strokeWidth={1.6} opacity={0.6} />
      <circle cx={0} cy={-18} r={10} fill={fill} />
      <circle cx={-8} cy={-13} r={7} fill={fill} opacity={0.9} />
      <circle cx={8} cy={-13} r={7} fill={fill} opacity={0.9} />
    </g>
  );
}

/** Ô ruộng: khe trắng giữa các ô là nét viền màu giấy. */
function Patch({ d, fill }: { d: string; fill: string }) {
  return <path d={d} fill={fill} stroke={C.cream} strokeWidth={5} strokeLinejoin="round" />;
}

/* ------------------------------------------------------------------ */
/* Hero: núi, đồng bằng ô vuông, sông uốn, nắng tròn                    */
/* ------------------------------------------------------------------ */
export function HeroScene() {
  return (
    <svg viewBox="0 0 1200 460" preserveAspectRatio="xMidYMax slice" aria-hidden="true" style={{ display: "block", width: "100%", height: "100%" }}>
      <circle cx={880} cy={132} r={40} fill={C.silt} opacity={0.6} />

      {/* núi xa rồi núi gần */}
      <Mountain cx={470} base={300} w={230} h={120} n={5} fill="#e1ecdb" stroke={C.sage2} />
      <Mountain cx={250} base={304} w={250} h={175} n={8} />
      <Mountain cx={1000} base={306} w={310} h={200} n={9} />
      <Mountain cx={680} base={304} w={170} h={105} n={5} fill="#dbe9d6" />

      {/* đồng bằng */}
      <rect x={0} y={300} width={1200} height={160} fill={C.lemon} />
      <Patch d="M-10 306 L150 298 L190 340 L-10 352Z" fill={C.moss} />
      <Patch d="M170 300 L360 304 L330 346 L200 342Z" fill="#a9c97c" />
      <Patch d="M350 306 L520 302 L560 338 L346 350Z" fill={C.leaf} />
      <Patch d="M560 304 L760 306 L740 348 L580 340Z" fill={C.moss} />
      <Patch d="M770 306 L960 302 L1010 346 L750 352Z" fill="#a9c97c" />
      <Patch d="M980 304 L1210 300 L1210 352 L1020 348Z" fill={C.leaf} />
      <Patch d="M-10 360 L130 356 L110 410 L-10 420Z" fill="#c9dc96" />
      <Patch d="M140 362 L300 372 L270 420 L120 414Z" fill={C.moss} />
      <Patch d="M690 372 L880 380 L850 430 L660 420Z" fill={C.leaf} />
      <Patch d="M900 384 L1070 374 L1100 428 L880 438Z" fill="#c9dc96" />
      <Patch d="M1080 380 L1210 384 L1210 440 L1110 436Z" fill={C.moss} />

      {/* sông uốn */}
      <path d="M1260 336 C1070 346 1010 392 830 388 S590 348 440 392 S200 452 -60 424" fill="none" stroke={C.river} strokeWidth={36} strokeLinecap="round" />
      <path d="M1260 336 C1070 346 1010 392 830 388 S590 348 440 392 S200 452 -60 424" fill="none" stroke={C.riverDeep} strokeWidth={18} strokeLinecap="round" opacity={0.5} />
      <g className="td6-flow">
        <Wave x={-200} y={392} len={1700} stroke={C.deep} opacity={0.35} />
        <Wave x={-120} y={438} len={1700} stroke={C.deep} opacity={0.25} />
      </g>

      {/* nhà và thốt nốt */}
      <Palm x={120} y={352} s={0.9} />
      <Palm x={150} y={356} s={0.7} />
      <Palm x={700} y={350} s={1} />
      <Palm x={1100} y={352} s={0.85} />
      <House x={260} y={344} />
      <House x={950} y={346} s={1.1} />
      <House x={470} y={344} s={0.9} />
      <Tree x={560} y={346} s={0.9} />
      <Tree x={585} y={350} s={0.7} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Bốn tranh nhỏ cho bốn khúc sông                                      */
/* ------------------------------------------------------------------ */
const vb = "0 0 600 190";
const vignetteStyle = { display: "block", width: "100%", height: "auto", borderRadius: 6 } as const;

/** ngày 01 · theo dòng: sông Hậu uốn quanh cù lao. */
export function VignetteRiver() {
  return (
    <svg viewBox={vb} aria-hidden="true" style={vignetteStyle}>
      <rect width={600} height={190} fill={C.lemon} />
      <Patch d="M-10 -10 L170 -10 L140 36 L-10 52Z" fill={C.moss} />
      <Patch d="M190 -10 L420 -10 L400 24 L210 30Z" fill="#c9dc96" />
      <Patch d="M440 -10 L610 -10 L610 50 L470 40Z" fill={C.leaf} />
      <Patch d="M-10 150 L190 160 L170 200 L-10 200Z" fill={C.leaf} />
      <Patch d="M440 156 L610 146 L610 200 L420 200Z" fill={C.moss} />
      <path d="M-30 78 C130 38 220 138 360 104 S540 70 640 112" fill="none" stroke={C.river} strokeWidth={62} strokeLinecap="round" />
      <path d="M-30 78 C130 38 220 138 360 104 S540 70 640 112" fill="none" stroke={C.riverDeep} strokeWidth={34} strokeLinecap="round" opacity={0.45} />
      {/* cù lao */}
      <path d="M262 100 C268 76 322 70 350 86 C376 100 362 128 322 128 C284 130 258 118 262 100Z" fill={C.moss} stroke={C.cream} strokeWidth={4} />
      <House x={300} y={96} s={0.9} />
      <Palm x={334} y={104} s={0.6} />
      <Palm x={278} y={110} s={0.5} />
      <g className="td6-flow">
        <Wave x={-200} y={64} len={1000} stroke={C.deep} opacity={0.3} />
        <Wave x={-160} y={146} len={1000} stroke={C.deep} opacity={0.3} />
      </g>
    </svg>
  );
}

/** ngày 02 · bồi đắp: đồng ruộng ô vuông, nhà người Chăm, ao nước. */
export function VignettePlain() {
  return (
    <svg viewBox={vb} aria-hidden="true" style={vignetteStyle}>
      <rect width={600} height={190} fill={C.lemon} />
      <Patch d="M-10 -10 L140 -10 L120 60 L-10 70Z" fill={C.leaf} />
      <Patch d="M150 -10 L300 -10 L330 56 L136 66Z" fill={C.moss} />
      <Patch d="M310 -10 L470 -10 L480 50 L340 52Z" fill="#a9c97c" />
      <Patch d="M480 -10 L610 -10 L610 70 L500 60Z" fill={C.leaf} />
      <Patch d="M-10 80 L110 76 L130 140 L-10 150Z" fill="#c9dc96" />
      <Patch d="M360 66 L500 70 L520 120 L350 112Z" fill="#c9dc96" />
      <Patch d="M-10 160 L150 150 L170 200 L-10 200Z" fill={C.moss} />
      <Patch d="M470 130 L610 126 L610 200 L450 200Z" fill={C.leaf} />
      {/* ao nước */}
      <path d="M200 120 C196 90 270 80 330 96 C372 108 362 150 310 156 C256 164 204 150 200 120Z" fill={C.river} stroke={C.cream} strokeWidth={4} />
      <Wave x={228} y={122} len={100} stroke={C.deep} opacity={0.4} />
      <Tree x={90} y={112} s={0.9} fill={C.deep} />
      <Tree x={116} y={118} s={0.7} fill={C.leaf} />
      <House x={160} y={60} />
      <House x={420} y={52} s={1.1} />
      <House x={540} y={116} s={0.9} />
      <Palm x={400} y={150} s={0.8} />
    </svg>
  );
}

/** ngày 03 · lắng đọng: rừng tràm trong nước, bèo xanh. */
export function VignetteForest() {
  return (
    <svg viewBox={vb} aria-hidden="true" style={vignetteStyle}>
      <rect width={600} height={190} fill={C.sage} opacity={0.55} />
      <rect y={92} width={600} height={98} fill={C.river} />
      <rect y={92} width={600} height={98} fill={C.riverDeep} opacity={0.25} />
      <Mountain cx={470} base={96} w={170} h={64} n={4} fill="#dbe9d6" stroke={C.sage2} sw={1.2} />
      {[60, 112, 176, 250, 330, 404, 478, 548].map((x, i) => (
        <Tree key={x} x={x} y={100 + (i % 3) * 6} s={0.9 + (i % 4) * 0.15} fill={i % 2 ? C.deep : C.jade} />
      ))}
      {/* bèo */}
      {[
        [90, 130], [140, 142], [210, 126], [270, 152], [340, 134], [400, 148], [460, 128], [520, 150], [300, 118],
      ].map(([x, y]) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx={13} ry={3.4} fill={C.leaf} opacity={0.85} />
      ))}
      <g className="td6-flow">
        <Wave x={-200} y={118} len={1000} stroke={C.deep} opacity={0.28} />
        <Wave x={-180} y={168} len={1000} stroke={C.deep} opacity={0.28} />
      </g>
    </svg>
  );
}

/** ngày 04 · hoà điệu: núi đường đồng mức, nắng sớm, thốt nốt, cánh đồng Óc Eo. */
export function VignetteMountain() {
  return (
    <svg viewBox={vb} aria-hidden="true" style={vignetteStyle}>
      <rect width={600} height={190} fill={C.cream} />
      <circle cx={470} cy={64} r={26} fill={C.silt} opacity={0.65} />
      <Mountain cx={170} base={128} w={190} h={106} n={7} />
      <Mountain cx={360} base={130} w={150} h={70} n={5} fill="#dbe9d6" />
      <rect y={126} width={600} height={64} fill={C.lemon} />
      <Patch d="M-10 132 L140 128 L150 168 L-10 176Z" fill={C.moss} />
      <Patch d="M150 130 L330 134 L350 172 L170 170Z" fill={C.leaf} />
      <Patch d="M340 132 L480 130 L520 172 L360 176Z" fill="#c9dc96" />
      <Patch d="M500 130 L610 132 L610 180 L530 174Z" fill={C.moss} />
      <Palm x={64} y={146} s={0.8} />
      <Palm x={92} y={150} s={0.6} />
      <Palm x={420} y={148} s={0.7} />
      <House x={250} y={142} s={0.9} />
    </svg>
  );
}
