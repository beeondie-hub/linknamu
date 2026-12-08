type Props = {
  name: string;
  bio: string;
  image?: string;
};

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <section className="mt-4 flex flex-col items-center text-center">
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image}
          alt={`${name} 프로필 사진`}
          className="h-28 w-28 rounded-full object-cover ring-2 ring-stone-200 dark:ring-stone-800"
        />
      ) : (
        <div
          aria-hidden
          className="flex h-28 w-28 items-center justify-center rounded-full bg-emerald-600 text-4xl font-semibold text-white"
        >
          {name.charAt(0)}
        </div>
      )}
      <h1 className="mt-5 text-xl font-bold tracking-wide">{name}</h1>
      <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">{bio}</p>
    </section>
  );
}
