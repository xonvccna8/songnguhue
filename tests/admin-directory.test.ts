import { describe, expect, it } from "vitest";
import { buildTeacherDirectory, hasTeacherDirectoryAccess } from "@/lib/admin-directory";
import { readClaims, toClaims } from "@/lib/namespace";

describe("quyền xem giáo viên toàn hệ thống", () => {
  it("chỉ nhận cờ boolean của quản trị Lớp Song Ngữ", () => {
    expect(hasTeacherDirectoryAccess({ lsnRole: "admin", lsnDirectoryAdmin: true })).toBe(true);
    for (const claims of [undefined, { lsnRole: "admin" }, { lsnRole: "teacher", lsnDirectoryAdmin: true }, { role: "admin", lsnDirectoryAdmin: true }, { lsnRole: "admin", lsnDirectoryAdmin: "true" }]) {
      expect(hasTeacherDirectoryAccess(claims)).toBe(false);
    }
  });
  it("không cấp cờ cho giáo viên hoặc học sinh dù đầu vào có cờ", () => {
    for (const role of ["teacher", "student"] as const) {
      expect(readClaims({ lsnRole: role, lsnSubject: "sinh", lsnDirectoryAdmin: true }).directoryAdmin).toBe(false);
      expect(toClaims({ role, schoolId: "s1", directoryAdmin: true })).not.toHaveProperty("lsnDirectoryAdmin");
    }
    expect(readClaims(toClaims({ role: "admin", schoolId: "s1", directoryAdmin: true })).directoryAdmin).toBe(true);
  });
});

describe("danh bạ toàn ứng dụng", () => {
  const user = (uid: string, customClaims: Record<string, unknown> = {}) => ({ uid, email: `${uid}@example.com`, disabled: false, customClaims, metadata: {} });
  it("lấy giáo viên ở các trường khác nhau và giáo viên chưa có hồ sơ, không lộ tài khoản app khác/học sinh", () => {
    const accounts = [user("ha", { lsnRole: "teacher", lsnSchool: "hue" }), user("gv2", { lsnRole: "teacher", lsnSchool: "s2" }), user("hs", { lsnRole: "student" }), user("other", { role: "teacher" }), user("pending"), user("stale", { lsnRole: "student" })];
    const profiles = new Map<string, Record<string, unknown>>([["pending", { role: "pending", requestedSchoolId: "s2" }], ["stale", { role: "teacher" }], ["deleted", { role: "teacher" }]]);
    const result = buildTeacherDirectory(accounts, profiles, new Map([["hue", "Trường Huế"]]));
    expect(result.map((u) => u.uid).sort()).toEqual(["gv2", "ha", "pending"]);
    expect(result.find((u) => u.uid === "ha")?.schoolName).toBe("Trường Huế");
    expect(result.find((u) => u.uid === "pending")?.schoolId).toBe("s2");
  });
  it("chỉ trả các trường hiển thị, không trả mật khẩu/hash hay claims khác", () => {
    const account = { ...user("ha", { lsnRole: "teacher", secretOtherApp: "hidden" }), passwordHash: "secret", refreshTokens: "secret", disabled: true };
    const result = buildTeacherDirectory([account], new Map(), new Map())[0];
    expect(result.disabled).toBe(true);
    expect(JSON.stringify(result)).not.toContain("secret");
    expect(result).not.toHaveProperty("customClaims");
    expect(result).not.toHaveProperty("passwordHash");
  });
});
