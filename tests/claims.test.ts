// Quyền theo vai: GV phải là GV phân môn Sinh; quản trị và HS không cần phân môn
import { describe, expect, it } from "vitest";
import { readClaims, toClaims } from "@/lib/namespace";

describe("readClaims — phân môn Sinh", () => {
  it("GV Sinh giữ vai trò giáo viên", () => {
    expect(readClaims({ lsnRole: "teacher", lsnSubject: "sinh", lsnSchool: "s1" }).role).toBe("teacher");
  });
  it("GV chưa gán phân môn → coi như chờ duyệt", () => {
    expect(readClaims({ lsnRole: "teacher", lsnSchool: "s1" }).role).toBeUndefined();
  });
  it("GV phân môn khác → coi như chờ duyệt", () => {
    expect(readClaims({ lsnRole: "teacher", lsnSubject: "toan" }).role).toBeUndefined();
  });
  it("Quản trị và HS không cần phân môn", () => {
    expect(readClaims({ lsnRole: "admin", lsnSchool: "s1" }).role).toBe("admin");
    expect(readClaims({ lsnRole: "student", lsnClasses: ["c1"] }).role).toBe("student");
  });
  it("toClaims: GV luôn mang phân môn Sinh, HS/quản trị thì không", () => {
    expect(toClaims({ role: "teacher", schoolId: "s1" }).lsnSubject).toBe("sinh");
    expect(toClaims({ role: "student", classIds: ["c1"] }).lsnSubject).toBeUndefined();
    expect(toClaims({ role: "admin" }).lsnSubject).toBeUndefined();
  });
});
