export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 아래 이미지 경로 (예: "/profile.jpg"). 비워두면 이름 첫 글자로 표시 */
  image?: string;
  links: LinkItem[];
};

export const profile: Profile = {
  name: "KS AHN",
  bio: "풀스택 개발자 | 요즘에는 AI 개발에 관심이 많아요",
  image: "/avatar.png",
  links: [
    { id: "github", title: "🧇 깃허브", url: "https://github.com/beeondie-hub" },
    { id: "blog", title: "📝 블로그", url: "https://blog.naver.com/beeondie" },
    { id: "email", title: "📧 이메일", url: "mailto:beeondie@gmail.com" },
  ],
};
