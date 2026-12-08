import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="flex min-h-dvh items-center justify-center px-4 py-8">
      <div className="w-full max-w-md rounded-3xl border-2 border-stone-300 bg-white/60 px-6 pb-8 pt-5 shadow-sm dark:border-stone-700 dark:bg-stone-900/40">
        <div className="flex justify-end">
          <ThemeToggle />
        </div>

        <ProfileHeader name={profile.name} bio={profile.bio} image={profile.image} />

        <ul className="mt-8 flex flex-col gap-3">
          {profile.links.map((link) => (
            <li key={link.id}>
              <LinkCard link={link} />
            </li>
          ))}
        </ul>

        <footer className="mt-10 text-center text-xs text-stone-400 dark:text-stone-600">
          링크나무
        </footer>
      </div>
    </main>
  );
}
