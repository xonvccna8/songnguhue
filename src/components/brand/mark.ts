// Hình bên trong logo (khung 40×40, chưa có nền): lá cây · tế bào · ADN · giọt nước.
// Dùng chung cho LogoMark (giao diện) và /icons/[name] (biểu tượng PWA) để hai nơi luôn giống nhau.
export const LOGO_BG = "#10322A";

export const LOGO_MARK =
  // Lá cây (trên trái)
  '<path d="M6.5 17.5 C6.5 10.5 11.5 6.5 18 6.5 C18 13.5 13.5 17.5 6.5 17.5 Z" fill="#6BD58E"/>' +
  '<path d="M8 16 L16.5 8" stroke="#178A47" stroke-width="1.3" stroke-linecap="round"/>' +
  // Tế bào có nhân (trên phải)
  '<circle cx="28" cy="12" r="5.6" fill="#FF7FA3"/>' +
  '<circle cx="29.2" cy="11" r="2.1" fill="#A3214F"/>' +
  // Chuỗi xoắn ADN (dưới trái)
  '<path d="M7 23 C13 25 11 31 17 33 M17 23 C11 25 13 31 7 33" stroke="#F9C74F" stroke-width="1.9" fill="none" stroke-linecap="round"/>' +
  '<path d="M9.6 25.6 H14.4 M9.6 30.4 H14.4" stroke="#F9C74F" stroke-width="1.2" stroke-linecap="round" opacity="0.8"/>' +
  // Giọt nước (dưới phải)
  '<path d="M28 22.5 C28 22.5 33 28 33 30.6 A5 5 0 0 1 23 30.6 C23 28 28 22.5 28 22.5 Z" fill="#4CC9DB"/>';
