// Linh vật "Mầm": một tế bào xanh có mầm lá trên đầu (chủ đề Vật sống — KHTN).
// Giữ tên component `Tam` để các trang đang dùng không phải sửa.
import { cn } from "cn";

type Mood = "happy" | "cheer" | "alert" | "calm" | "sleepy";

const INK = "#10322A";

export function Tam({ mood = "happy", className, title = "Mầm" }: { mood?: Mood; className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={cn("size-24", className)} role="img" aria-label={title}>
      <defs>
        <radialGradient id="mam-body" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#B7F0C8" />
          <stop offset="60%" stopColor="#5FCB86" />
          <stop offset="100%" stopColor="#2FA35E" />
        </radialGradient>
        <linearGradient id="mam-leaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8BE09F" />
          <stop offset="100%" stopColor="#178A47" />
        </linearGradient>
      </defs>

      {/* Bóng dưới chân */}
      <ellipse cx="60" cy="113" rx="34" ry="4.5" fill={INK} opacity="0.12" />

      {/* Mầm lá trên đầu: đung đưa nhẹ */}
      <g className="animate-sway" style={{ transformOrigin: "60px 30px", transformBox: "view-box" }}>
        <path d="M60 30 C60 22 60 18 61 12" stroke="#178A47" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M61 14 C66 4 80 3 86 8 C80 16 68 19 61 14 Z" fill="url(#mam-leaf)" />
        <path d="M60 18 C54 9 42 9 37 14 C43 21 54 22 60 18 Z" fill="url(#mam-leaf)" />
        <path d="M62 13 L80 8" stroke="#E8FBEF" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
      </g>

      {/* Thân tế bào: màng + tế bào chất, "thở" nhẹ */}
      <g className="animate-breathe">
        <circle cx="60" cy="68" r="40" fill="url(#mam-body)" stroke="#178A47" strokeWidth="5" />
        {/* Bào quan trang trí: lục lạp + ti thể */}
        <ellipse cx="32" cy="58" rx="6" ry="3.5" fill="#178A47" opacity="0.45" transform="rotate(-30 32 58)" />
        <ellipse cx="90" cy="86" rx="6" ry="3.5" fill="#178A47" opacity="0.45" transform="rotate(25 90 86)" />
        <circle cx="86" cy="50" r="3.5" fill="#F9C74F" opacity="0.9" />
        <circle cx="34" cy="90" r="2.8" fill="#F9C74F" opacity="0.9" />
        {/* Ánh sáng */}
        <path d="M38 44 Q46 36 56 35" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.5" />
      </g>

      {mood === "cheer" && (
        <g stroke="#F9C74F" strokeWidth="4" strokeLinecap="round">
          <path d="M14 46 l-8 -6" />
          <path d="M10 64 l-9 0" />
          <path d="M106 46 l8 -6" />
          <path d="M110 64 l9 0" />
        </g>
      )}

      {/* Mắt */}
      {mood === "sleepy" ? (
        <g stroke={INK} strokeWidth="4" strokeLinecap="round" fill="none">
          <path d="M40 70 q6 5 12 0" />
          <path d="M68 70 q6 5 12 0" />
        </g>
      ) : (
        <g className="animate-blink">
          <circle cx="46" cy="68" r={mood === "alert" ? 11 : 9.5} fill="#fff" />
          <circle cx="74" cy="68" r={mood === "alert" ? 11 : 9.5} fill="#fff" />
          <circle cx={mood === "calm" ? 46 : 47.5} cy="69" r="5" fill={INK} />
          <circle cx={mood === "calm" ? 74 : 75.5} cy="69" r="5" fill={INK} />
          <circle cx="49" cy="66.5" r="1.6" fill="#fff" />
          <circle cx="77" cy="66.5" r="1.6" fill="#fff" />
        </g>
      )}

      {/* Má hồng */}
      {(mood === "happy" || mood === "cheer") && (
        <g fill="#FF7FA3" opacity="0.6">
          <ellipse cx="34" cy="82" rx="5" ry="3" />
          <ellipse cx="86" cy="82" rx="5" ry="3" />
        </g>
      )}

      {/* Miệng */}
      {mood === "happy" && <path d="M51 83 Q60 92 69 83" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" />}
      {mood === "cheer" && <path d="M49 82 Q60 98 71 82 Z" fill={INK} stroke={INK} strokeWidth="3" strokeLinejoin="round" />}
      {mood === "alert" && <ellipse cx="60" cy="87" rx="5" ry="6" fill={INK} />}
      {mood === "calm" && <path d="M53 85 h14" stroke={INK} strokeWidth="4" strokeLinecap="round" />}
      {mood === "sleepy" && <path d="M54 85 Q60 89 66 85" stroke={INK} strokeWidth="3.5" fill="none" strokeLinecap="round" />}
    </svg>
  );
}
