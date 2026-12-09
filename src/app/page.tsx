import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <>
      {/* 배경: 크림 → 연한 살구 그라데이션 + 글래스 카드 뒤로 비치는 은은한 빛 번짐 */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#fdf8f2] via-[#fcefe3] to-[#f9dcc8] dark:from-[#16110e] dark:via-[#1d1612] dark:to-[#2a1c15]" />
        <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-orange-200/60 blur-3xl dark:bg-orange-500/10" />
        <div className="absolute -right-20 top-1/2 h-80 w-80 rounded-full bg-rose-200/50 blur-3xl dark:bg-rose-500/10" />
      </div>

      {/* 화면 세로·가로 중앙 정렬 */}
      {/* 화면 세로·가로 중앙 정렬. 모바일은 바깥 여백을 줄여 첫 화면에 다 들어오게 */}
      <main className="flex min-h-dvh items-center justify-center px-4 py-4 sm:px-6 sm:py-10">
        {/* 테두리 컨테이너: 배경과 어울리는 따뜻한 베이지 선 + 은은한 반투명 면 */}
        <div className="relative w-full max-w-md rounded-[2rem] border border-[#e8d2c0] bg-white/25 px-6 pb-6 pt-7 shadow-[0_20px_60px_-30px_rgba(150,90,50,0.35)] backdrop-blur-sm sm:px-8 sm:pb-8 sm:pt-10 short:pb-5 short:pt-5 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-[0_20px_60px_-30px_rgba(0,0,0,0.8)]">
          {/* 토글은 모서리에 띄워서 별도 줄을 차지하지 않게 */}
          <div className="absolute right-4 top-4 sm:right-5 sm:top-5">
            <ThemeToggle />
          </div>

          <ProfileHeader name={profile.name} bio={profile.bio} image={profile.image} />

          <ul className="mt-7 flex flex-col gap-3 sm:mt-10 sm:gap-4 short:mt-5 short:gap-2.5">
            {profile.links.map((link) => (
              <li key={link.id}>
                <LinkCard link={link} />
              </li>
            ))}
          </ul>

          <footer className="mt-8 text-center sm:mt-12 short:mt-5 text-xs tracking-wide text-stone-400 dark:text-stone-500">
            링크나무
          </footer>
        </div>
      </main>
    </>
  );
}
