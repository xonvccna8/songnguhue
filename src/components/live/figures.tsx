// Hình vẽ Sinh học (mạch Vật sống) cho bảng trình chiếu — các phần hiện dần theo bước (step)
import type { FigureId, Lang } from "@/lib/live/types";

interface Props {
  step: number;
  lang: Lang;
  labels?: { top?: string; left?: string };
  className?: string;
}

// Màu bào quan (cố định, nổi trên nền bảng xanh đậm)
const LEAF = "#6BD58E";
const CHLORO = "#5FCB86";
const NUCLEUS = "#FF7FA3";
const NUCLEOLUS = "#A3214F";
const WATER = "#4CC9DB";

/** Nhóm hiện khi bước hiện tại ≥ s */
function G({ s, step, children }: { s: number; step: number; children: React.ReactNode }) {
  return (
    <g className="transition-opacity duration-500" style={{ opacity: step >= s ? 1 : 0 }}>
      {children}
    </g>
  );
}

/** Nhãn song ngữ trong hình: chữ Anh thẳng, chữ Việt nghiêng mờ */
function Lbl({ x, y, en, vi, lang, anchor }: { x: number; y: number; en: string; vi: string; lang: Lang; anchor?: "start" | "middle" | "end" }) {
  return (
    <>
      {lang !== "vi" && (
        <text x={x} y={y} textAnchor={anchor} fontSize="24" fill="var(--chalk)">
          {en}
        </text>
      )}
      {lang !== "en" && (
        <text x={x} y={lang === "vi" ? y : y + 22} textAnchor={anchor} fontSize={lang === "vi" ? 24 : 18} fill={lang === "vi" ? "var(--chalk)" : "var(--chalk-dim)"} fontStyle={lang === "vi" ? "normal" : "italic"}>
          {vi}
        </text>
      )}
    </>
  );
}

/** Đường chỉ từ nhãn tới bộ phận */
const Pointer = ({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) => (
  <g>
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--hi)" strokeWidth="2.5" />
    <circle cx={x2} cy={y2} r="5" fill="var(--hi)" />
  </g>
);

const CHLOROPLASTS: [number, number, number][] = [
  [222, 262, -20],
  [292, 292, 10],
  [470, 112, 25],
  [482, 276, -15],
  [420, 300, 5],
];

/** Tế bào thực vật: 0 khung · 1 thành + màng · 2 tế bào chất · 3 nhân · 4 lục lạp · 5 không bào */
function PlantCell({ step, lang, className }: Props) {
  return (
    <svg viewBox="-60 0 800 390" className={className} role="img" aria-label="Plant cell with cell wall, cell membrane, cytoplasm, nucleus, chloroplasts and vacuole">
      <G s={0} step={step}>
        <rect x="170" y="50" width="360" height="280" rx="28" fill="none" stroke={LEAF} strokeWidth="10" />
      </G>
      <G s={1} step={step}>
        <rect x="184" y="64" width="332" height="252" rx="20" fill="none" stroke="var(--chalk)" strokeWidth="3" />
        <Pointer x1={548} y1={58} x2={528} y2={70} />
        <Lbl x={556} y={56} en="cell wall" vi="thành tế bào" lang={lang} />
        <Pointer x1={150} y1={76} x2={186} y2={96} />
        <Lbl x={142} y={74} en="cell membrane" vi="màng tế bào" lang={lang} anchor="end" />
      </G>
      <G s={2} step={step}>
        <rect x="186" y="66" width="328" height="248" rx="19" fill={LEAF} fillOpacity=".14" />
        <Pointer x1={150} y1={236} x2={210} y2={210} />
        <Lbl x={142} y={234} en="cytoplasm" vi="chất tế bào" lang={lang} anchor="end" />
      </G>
      <G s={3} step={step}>
        <circle cx="252" cy="134" r="36" fill={NUCLEUS} fillOpacity=".85" />
        <circle cx="260" cy="128" r="12" fill={NUCLEOLUS} />
        <Pointer x1={150} y1={150} x2={218} y2={140} />
        <Lbl x={142} y={154} en="nucleus" vi="nhân tế bào" lang={lang} anchor="end" />
      </G>
      <G s={4} step={step}>
        {CHLOROPLASTS.map(([cx, cy, r]) => (
          <ellipse key={`${cx}-${cy}`} cx={cx} cy={cy} rx="21" ry="11" fill={CHLORO} stroke="#178A47" strokeWidth="2" transform={`rotate(${r} ${cx} ${cy})`} />
        ))}
        <Pointer x1={548} y1={150} x2={486} y2={118} />
        <Lbl x={556} y={154} en="chloroplast" vi="lục lạp" lang={lang} />
      </G>
      <G s={5} step={step}>
        <ellipse cx="372" cy="196" rx="96" ry="70" fill={WATER} fillOpacity=".3" stroke={WATER} strokeWidth="3" />
        <Pointer x1={548} y1={240} x2={452} y2={214} />
        <Lbl x={556} y={244} en="vacuole" vi="không bào" lang={lang} />
      </G>
    </svg>
  );
}

/** Tế bào động vật: 0 khung · 1 màng · 2 tế bào chất · 3 nhân */
function AnimalCell({ step, lang, className }: Props) {
  return (
    <svg viewBox="-60 0 800 390" className={className} role="img" aria-label="Animal cell with cell membrane, cytoplasm and nucleus">
      <G s={0} step={step}>
        <path d="M350 52 C470 44 540 120 530 200 C522 286 440 344 340 336 C238 330 168 270 172 186 C176 104 244 58 350 52 Z" fill="none" stroke="var(--chalk)" strokeWidth="4" />
      </G>
      <G s={1} step={step}>
        <Pointer x1={150} y1={96} x2={214} y2={110} />
        <Lbl x={142} y={94} en="cell membrane" vi="màng tế bào" lang={lang} anchor="end" />
      </G>
      <G s={2} step={step}>
        <path d="M350 56 C466 48 534 122 526 200 C518 282 438 340 340 332 C240 326 174 268 176 186 C180 106 246 62 350 56 Z" fill={NUCLEUS} fillOpacity=".12" />
        <Pointer x1={556} y1={262} x2={470} y2={262} />
        <Lbl x={564} y={262} en="cytoplasm" vi="chất tế bào" lang={lang} />
      </G>
      <G s={3} step={step}>
        <circle cx="336" cy="186" r="44" fill={NUCLEUS} fillOpacity=".85" />
        <circle cx="346" cy="178" r="14" fill={NUCLEOLUS} />
        <Pointer x1={556} y1={140} x2={376} y2={170} />
        <Lbl x={564} y={140} en="nucleus" vi="nhân tế bào" lang={lang} />
      </G>
    </svg>
  );
}

/** Một tế bào nhỏ (dùng trong sơ đồ phân chia) */
const MiniCell = ({ cx, cy, r }: { cx: number; cy: number; r: number }) => (
  <g>
    <circle cx={cx} cy={cy} r={r} fill={LEAF} fillOpacity=".18" stroke={LEAF} strokeWidth="4" />
    <circle cx={cx} cy={cy} r={r * 0.32} fill={NUCLEUS} fillOpacity=".9" />
  </g>
);

const Arrow = ({ x }: { x: number }) => <path d={`M${x} 190 h56 m-14 -12 l14 12 l-14 12`} fill="none" stroke="var(--hi)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />;

/** Tế bào lớn lên và phân chia: 0 một tế bào · 1 hai tế bào · 2 bốn tế bào */
function CellDivision({ step, lang, className }: Props) {
  return (
    <svg viewBox="0 0 700 390" className={className} role="img" aria-label="One cell divides into two cells, then four cells">
      <G s={0} step={step}>
        <MiniCell cx={110} cy={190} r={58} />
        <Lbl x={110} y={300} en="1 cell" vi="1 tế bào" lang={lang} anchor="middle" />
      </G>
      <G s={1} step={step}>
        <Arrow x={190} />
        <MiniCell cx={330} cy={132} r={44} />
        <MiniCell cx={330} cy={248} r={44} />
        <Lbl x={330} y={330} en="2 cells" vi="2 tế bào" lang={lang} anchor="middle" />
      </G>
      <G s={2} step={step}>
        <Arrow x={398} />
        <MiniCell cx={520} cy={132} r={36} />
        <MiniCell cx={610} cy={132} r={36} />
        <MiniCell cx={520} cy={248} r={36} />
        <MiniCell cx={610} cy={248} r={36} />
        <Lbl x={565} y={330} en="4 cells" vi="4 tế bào" lang={lang} anchor="middle" />
      </G>
    </svg>
  );
}

/** Hai tế bào A (thực vật) và B (động vật) cạnh nhau để so sánh — tĩnh; labels.top = chú thích dưới hình */
function CellsAB({ labels, className }: Props) {
  return (
    <svg viewBox="0 0 700 360" className={className} role="img" aria-label="Cell A: a plant cell. Cell B: an animal cell.">
      <rect x="70" y="60" width="240" height="190" rx="20" fill={LEAF} fillOpacity=".14" stroke={LEAF} strokeWidth="8" />
      <ellipse cx="205" cy="160" rx="62" ry="46" fill={WATER} fillOpacity=".3" stroke={WATER} strokeWidth="2.5" />
      <circle cx="118" cy="104" r="24" fill={NUCLEUS} fillOpacity=".85" />
      {[
        [110, 210],
        [280, 92],
        [282, 220],
      ].map(([cx, cy]) => (
        <ellipse key={`${cx}-${cy}`} cx={cx} cy={cy} rx="16" ry="9" fill={CHLORO} stroke="#178A47" strokeWidth="2" />
      ))}
      <path d="M520 62 C610 58 652 116 646 160 C640 222 584 256 512 252 C440 248 396 206 398 152 C400 98 446 66 520 62 Z" fill={NUCLEUS} fillOpacity=".12" stroke="var(--chalk)" strokeWidth="4" />
      <circle cx="516" cy="156" r="32" fill={NUCLEUS} fillOpacity=".85" />
      <g fill="var(--chalk)" fontSize="34" fontWeight="700" textAnchor="middle">
        <text x="190" y="300">A</text>
        <text x="520" y="300">B</text>
      </g>
      {labels?.top && (
        <text x="350" y="345" textAnchor="middle" fontSize="24" fill="var(--hi)">
          {labels.top}
        </text>
      )}
    </svg>
  );
}

export function Figure({ id, ...p }: Props & { id: FigureId }) {
  switch (id) {
    case "plant-cell":
      return <PlantCell {...p} />;
    case "animal-cell":
      return <AnimalCell {...p} />;
    case "cell-division":
      return <CellDivision {...p} />;
    case "cells-ab":
      return <CellsAB {...p} />;
    default:
      // Hình của bài Toán cũ (tam giác) đã bỏ → không vẽ gì
      return null;
  }
}
