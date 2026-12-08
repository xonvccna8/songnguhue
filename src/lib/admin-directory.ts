export interface DirectoryAccount {
  uid: string;
  displayName: string;
  email: string | null;
  role: "teacher" | "admin" | "pending";
  subject: string | null;
  schoolId: string | null;
  schoolName: string | null;
  disabled: boolean;
  lastSignInTime: string | null;
}

interface DirectoryAuthUser {
  uid: string;
  displayName?: string;
  email?: string;
  disabled: boolean;
  customClaims?: Record<string, unknown>;
  metadata: { lastSignInTime?: string };
}

export function hasTeacherDirectoryAccess(claims: Record<string, unknown> | undefined): boolean {
  return claims?.lsnRole === "admin" && claims.lsnDirectoryAdmin === true;
}

/** Chỉ đưa tài khoản Lớp Song Ngữ vào danh bạ; không đưa tài khoản app khác trên Firebase dùng chung. */
export function buildTeacherDirectory(
  authUsers: DirectoryAuthUser[],
  profiles: Map<string, Record<string, unknown>>,
  schools: Map<string, string>,
): DirectoryAccount[] {
  const list: DirectoryAccount[] = [];
  for (const auth of authUsers) {
    const p = profiles.get(auth.uid);
    const raw = auth.customClaims ?? {};
    const rawRole = raw.lsnRole ?? p?.role;
    if (rawRole !== "teacher" && rawRole !== "admin" && rawRole !== "pending") continue;
    const schoolId = String(raw.lsnSchool || p?.schoolId || p?.requestedSchoolId || "") || null;
    list.push({
      uid: auth.uid,
      displayName: auth.displayName || String(p?.displayName || auth.email || "Chưa có tên"),
      email: auth.email ?? null,
      role: rawRole,
      subject: String(raw.lsnSubject || p?.subject || "") || null,
      schoolId,
      schoolName: schoolId ? schools.get(schoolId) ?? schoolId : null,
      disabled: auth.disabled,
      lastSignInTime: auth.metadata.lastSignInTime || null,
    });
  }
  return list.sort((a, b) => a.displayName.localeCompare(b.displayName, "vi"));
}
