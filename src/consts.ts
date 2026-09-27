/**
 * Site-wide constants. Keep author and SEO metadata here so layouts and
 * components can import a single source of truth.
 */

export const SITE = {
  title: "Lewis Tech Blog",
  shortTitle: "Lewis Tech Blog",
  tagline: "When can I stop calling myself a beginner?",
  description:
    "관심 가는 기술 트렌드를 직접 정리하는 노트.",
  url: "https://lewislim579.github.io",
  defaultLocale: "ko",
  lang: "ko",
  ogImage: "/og-default.svg",
} as const;

export const AUTHOR = {
  name: "Lewis Hyeonwoo Lim",
  koreanName: "임현우",
  bio: "When can I stop calling myself a beginner?",
  role: "",
  location: "Seoul, KOR",
  email: "",
  avatar: "/images/lewisprofile.png",
} as const;

export const SOCIALS = [
  {
    name: "GitHub",
    url: "https://github.com/LewisLim579",
    handle: "@LewisLim579",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/hyeonwoo-lim-91522214a/",
    handle: "hyeonwoo-lim",
  },
  {
    name: "RSS",
    url: "/rss.xml",
    handle: "Feed",
  },
] as const;

export const NAV = [
  { label: "Home", href: "/" },
  { label: "Posts", href: "/posts/" },
  { label: "AWS AI", href: "/aws-ai-study/" },
  { label: "About", href: "/about/" },
] as const;
