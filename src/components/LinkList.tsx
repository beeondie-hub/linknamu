"use client";

import { useEffect, useState } from "react";
import type { ClickCounts } from "@/app/api/clicks/route";
import { isTracked, type LinkItem } from "@/data/profile";
import LinkCard from "./LinkCard";

export default function LinkList({ links }: { links: LinkItem[] }) {
  // 서버에서 받은 값 (받기 전에는 비어 있어 0회로 표시)
  const [serverCounts, setServerCounts] = useState<ClickCounts>({});
  // 눌렀지만 아직 서버 저장이 확인되지 않은 횟수 (누르자마자 숫자가 오르도록 잠깐 더해 둔다)
  const [pending, setPending] = useState<ClickCounts>({});

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/clicks", { cache: "no-store", signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      // 이미 클릭 응답으로 받은 더 큰 값이 있으면 그 값을 유지 (응답 순서가 뒤바뀌어도 줄지 않게)
      .then((data: ClickCounts) =>
        setServerCounts((prev) => {
          const next = { ...data };
          for (const [id, n] of Object.entries(prev)) next[id] = Math.max(next[id] ?? 0, n);
          return next;
        }),
      )
      .catch(() => {}); // 실패하면 0회(+이번에 누른 횟수) 그대로 둔다
    return () => controller.abort();
  }, []);

  const addPending = (id: string, delta: number) =>
    setPending((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + delta }));

  const handleClick = (id: string) => {
    addPending(id, 1);
    // keepalive: 새 탭으로 넘어가거나 페이지를 떠나도 요청이 끝까지 전송된다
    fetch("/api/click", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
      keepalive: true,
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then(({ count }: { count: number }) => {
        // DB에 실제로 저장된 값으로 맞춘다
        setServerCounts((prev) => ({ ...prev, [id]: Math.max(prev[id] ?? 0, count) }));
      })
      .catch((err) => console.error("[click] 저장 실패:", err))
      // 성공하면 서버 값에 반영됐고, 실패하면 화면에서도 되돌린다 → 새로고침해도 숫자가 같다
      .finally(() => addPending(id, -1));
  };

  return (
    <ul className="mt-7 flex flex-col gap-3 sm:mt-10 sm:gap-4 short:mt-5 short:gap-2.5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            link={link}
            count={
              isTracked(link) ? (serverCounts[link.id] ?? 0) + (pending[link.id] ?? 0) : null
            }
            onClicked={handleClick}
          />
        </li>
      ))}
    </ul>
  );
}
