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
  name: "안규승",
  bio: "세계 최강 바이브코더",
  image: "",
  links: [
    { id: "github", title: "GitHub", url: "https://github.com/" },
    { id: "instagram", title: "Instagram", url: "https://instagram.com/" },
    { id: "blog", title: "블로그", url: "https://velog.io/" },
  ],
};
