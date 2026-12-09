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

export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => recordClick(link.id)}
      onAuxClick={(e) => e.button === 1 && recordClick(link.id)}
      className="block w-full rounded-2xl border border-white/70 bg-white/45 px-6 py-3.5 text-center sm:py-4 short:py-3 text-[15px] font-medium text-stone-800 shadow-[0_4px_24px_-10px_rgba(150,90,50,0.25)] backdrop-blur-md transition duration-200 ease-out hover:-translate-y-px hover:bg-white/65 hover:shadow-[0_8px_28px_-10px_rgba(150,90,50,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-white/10 dark:bg-white/[0.06] dark:text-stone-100 dark:shadow-[0_4px_24px_-10px_rgba(0,0,0,0.6)] dark:hover:bg-white/10 dark:focus-visible:ring-orange-400/60"
    >
      {link.title}
    </a>
  );
}
