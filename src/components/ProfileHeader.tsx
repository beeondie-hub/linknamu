type Props = {
  name: string;
  bio: string;
  image?: string;
};

// 사진 공통 모양: 흰 테두리 + 아래로 떨어지는 따뜻한 그림자로 살짝 떠 있는 느낌
const avatarClass =
  "h-24 w-24 sm:h-28 sm:w-28 short:h-20 short:w-20 rounded-full ring-4 ring-white/80 shadow-[0_12px_32px_-8px_rgba(160,90,50,0.45)] dark:ring-white/10 dark:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.7)]";

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <section className="flex flex-col items-center text-center">
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt={`${name} 프로필 사진`} className={`${avatarClass} object-cover`} />
      ) : (
        <div
          aria-hidden
          className={`${avatarClass} flex items-center justify-center bg-gradient-to-br from-orange-300 to-rose-300 text-4xl font-semibold text-white`}
        >
          {name.charAt(0)}
        </div>
      )}
      <h1 className="mt-4 text-xl font-bold sm:mt-6 sm:text-2xl short:mt-3 tracking-tight text-stone-900 dark:text-stone-50">
        {name}
      </h1>
      <p className="mt-2 max-w-xs text-balance break-keep text-[15px] leading-relaxed text-stone-500 dark:text-stone-400">
        {bio}
      </p>
    </section>
  );
}
