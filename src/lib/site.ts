// Firebase DÙNG CHUNG với trang của giáo viên khác (cùng tiền tố "lsn_") → mỗi trang có MÃ TRƯỜNG riêng
// (DEFAULT_SCHOOL_ID trên Vercel). Trang này chỉ hiện dữ liệu của trường mình + kho chung (không gắn trường).

/** Dữ liệu dùng được ở trang này: kho chung (không có schoolId) hoặc đúng trường của người đang đăng nhập */
export const inMySchool = (x: { schoolId?: string | null }, schoolId: string | null | undefined) =>
  !x.schoolId || (!!schoolId && x.schoolId === schoolId);
