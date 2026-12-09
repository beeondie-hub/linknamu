"use client";

import { useEffect, useState } from "react";
import type { ClickCounts } from "@/app/api/clicks/route";
import { isTracked, type LinkItem } from "@/data/profile";
import LinkCard from "./LinkCard";

export default function LinkList({ links }: { links: LinkItem[] }) {
  // 서버에서 받은 값 (받기 전에는 비어 있어 0회로 표시)
  const [serverCounts, setServerCounts] = useState<ClickCounts>({});
  // 이 화면에서 누른 횟수: 서버 값을 받기 전에 눌러도 사라지지 않도록 따로 더한다
  const [localClicks, setLocalClicks] = useState<ClickCounts>({});

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/clicks", { cache: "no-store", signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: ClickCounts) => setServerCounts(data))
      .catch(() => {}); // 실패하면 0회(+이번에 누른 횟수) 그대로 둔다
    return () => controller.abort();
  }, []);

  const handleClick = (id: string) =>
    setLocalClicks((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));

  return (
    <ul className="mt-7 flex flex-col gap-3 sm:mt-10 sm:gap-4 short:mt-5 short:gap-2.5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            link={link}
            count={
              isTracked(link) ? (serverCounts[link.id] ?? 0) + (localClicks[link.id] ?? 0) : null
            }
            onClicked={handleClick}
          />
        </li>
      ))}
    </ul>
  );
}
