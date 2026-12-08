// Hình thiên nhiên điểm nhấn + biểu tượng 4 ô đáp án (không chỉ phân biệt bằng màu).
// Giữ tên khoá cũ cho ô A/B/C/D: triangle = lá · diamond = giọt nước · circle = bông hoa · square = tế bào lục giác
import { Dna } from "lucide-react";
import { cn } from "cn";

export type ShapeKind = "triangle" | "diamond" | "circle" | "square";

export const SHAPE_COLORS: Record<ShapeKind, { bg: string; dk: string; text: string; label: string }> = {
  triangle: { bg: "#178A47", dk: "#0F6A35", text: "#fff", label: "A" },
  diamond: { bg: "#1C7ED6", dk: "#1560A8", text: "#fff", label: "B" },
  circle: { bg: "#F9C74F", dk: "#C99A1F", text: "#10322A", label: "C" },
  square: { bg: "#D9366F", dk: "#A3214F", text: "#fff", label: "D" },
};

/** Tên hình (đọc cho trình đọc màn hình / chú thích) */
export const SHAPE_NAME: Record<ShapeKind, string> = { triangle: "Lá", diamond: "Giọt nước", circle: "Bông hoa", square: "Tế bào" };

const PETALS: [number, number][] = [
  [12, 6.2],
  [17.5, 10.2],
  [15.4, 16.8],
  [8.6, 16.8],
  [6.5, 10.2],
];

export function ShapeIcon({ kind, className, color = "currentColor" }: { kind: ShapeKind; className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("size-5", className)} aria-hidden>
      {kind === "triangle" && (
        <>
          <path d="M3.5 20.5 C3.5 10 10 3.5 20.5 3.5 C20.5 14 14 20.5 3.5 20.5 Z" fill={color} />
          <path d="M5 19 L17 7" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" opacity="0.4" />
        </>
      )}
      {kind === "diamond" && <path d="M12 2.5 C12 2.5 19.5 11 19.5 15 A7.5 7.5 0 0 1 4.5 15 C4.5 11 12 2.5 12 2.5 Z" fill={color} />}
      {kind === "circle" && (
        <>
          {PETALS.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="4.3" fill={color} />
          ))}
          <circle cx="12" cy="12" r="2.8" fill="#fff" opacity="0.5" />
        </>
      )}
      {kind === "square" && (
        <>
          <path d="M12 2.5 L20.5 7.25 V16.75 L12 21.5 L3.5 16.75 V7.25 Z" fill={color} strokeLinejoin="round" />
          <circle cx="13" cy="11" r="3" fill="#fff" opacity="0.45" />
        </>
      )}
    </svg>
  );
}

/** Lá, hoa, giọt nước, tế bào, ADN trôi nổi làm nền trang trí */
export function FloatingShapes({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const o = tone === "dark" ? 0.22 : 0.9;
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <ShapeIcon kind="triangle" color="#3FB872" className="animate-sway absolute top-[3%] left-[2%] size-11 opacity-90 [--r:-12deg]" />
      <ShapeIcon kind="circle" color="#F9C74F" className="animate-float absolute top-[16%] right-[8%] size-12 [animation-delay:-2s]" />
      <ShapeIcon kind="diamond" color="#4CC9DB" className="animate-float absolute bottom-[18%] left-[10%] size-8 [animation-delay:-4s]" />
      <ShapeIcon kind="square" color="#FF7FA3" className="animate-breathe absolute right-[14%] bottom-[10%] size-10 [animation-delay:-1s]" />
      <Dna className="animate-spin-slow absolute top-[48%] left-[44%] size-9 text-teal opacity-30" strokeWidth={2.2} />
      <ShapeIcon kind="triangle" color="#178A47" className="animate-sway absolute right-[38%] bottom-[4%] size-7 opacity-60 [--r:30deg] [animation-delay:-3s]" />
      <div className="absolute -top-24 -right-24 size-72 rounded-full bg-sun/30 blur-3xl" style={{ opacity: o }} />
      <div className="absolute -bottom-32 -left-24 size-80 rounded-full bg-blue/20 blur-3xl" style={{ opacity: o }} />
    </div>
  );
}
