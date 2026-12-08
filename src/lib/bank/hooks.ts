"use client";

// GV / quản trị: toàn bộ ngân hàng câu hỏi (theo dõi thời gian thực). HS không đọc được (có đáp án).
import { useEffect, useMemo, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase/client";
import { COL } from "@/lib/namespace";
import type { BankDoc } from "@/lib/bank/questions";
import { useAuth } from "@/lib/auth/auth-context";
import { inMySchool } from "@/lib/site";

export function useBankQuestions() {
  const [state, setState] = useState<{ data: BankDoc[]; loading: boolean; error: string | null }>({ data: [], loading: true, error: null });
  useEffect(
    () =>
      onSnapshot(
        collection(db(), COL.questions),
        (s) =>
          setState({
            data: s.docs.map((d) => ({ id: d.id, ...d.data() }) as BankDoc).sort((a, b) => (b.createdAt?.toMillis() ?? 0) - (a.createdAt?.toMillis() ?? 0)),
            loading: false,
            error: null,
          }),
        (e) => setState({ data: [], loading: false, error: e.message })
      ),
    []
  );
  // Chỉ câu hỏi của trường mình + kho chung (Firebase dùng chung với trang GV khác)
  const sid = useAuth().claims.schoolId;
  return useMemo(() => ({ ...state, data: state.data.filter((q) => inMySchool(q, sid)) }), [state, sid]);
}
