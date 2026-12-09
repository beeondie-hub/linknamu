"use client";

import type { LinkItem } from "@/data/profile";

function recordClick(id: string) {
  const body = JSON.stringify({ id });
  // sendBeacon은 페이지를 떠나도 전송이 끊기지 않는다
  if (navigator.sendBeacon?.("/api/click", new Blob([body], { type: "application/json" }))) {
    return;
  }
  fetch("/api/click", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => {});
}

type Props = {
  link: LinkItem;
  /** null이면 클릭 수를 집계·표시하지 않는 링크 */
  count: number | null;
  /** 클릭이 기록될 때 화면의 숫자를 바로 올리기 위해 부모에게 알림 */
  onClicked: (id: string) => void;
};

export default function LinkCard({ link, count, onClicked }: Props) {
  const handle = () => {
    if (count === null) return;
    recordClick(link.id);
    onClicked(link.id);
  };

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handle}
      onAuxClick={(e) => e.button === 1 && handle()}
      // 제목은 가운데, 클릭 수는 오른쪽: 좌우 여백을 같게 둬서 제목이 정확히 가운데에 오도록
      className="relative block w-full rounded-2xl border border-white/70 bg-white/45 px-16 py-3.5 text-center sm:py-4 short:py-3 text-[15px] font-medium text-stone-800 shadow-[0_4px_24px_-10px_rgba(150,90,50,0.25)] backdrop-blur-md transition duration-200 ease-out hover:-translate-y-px hover:bg-white/65 hover:shadow-[0_8px_28px_-10px_rgba(150,90,50,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-white/10 dark:bg-white/[0.06] dark:text-stone-100 dark:shadow-[0_4px_24px_-10px_rgba(0,0,0,0.6)] dark:hover:bg-white/10 dark:focus-visible:ring-orange-400/60"
    >
      {link.title}
      {count !== null && (
        <span className="absolute right-5 top-1/2 -translate-y-1/2 text-xs font-normal tabular-nums text-stone-400 dark:text-stone-500">
          {count.toLocaleString("ko-KR")}회
        </span>
      )}
    </a>
  );
}
