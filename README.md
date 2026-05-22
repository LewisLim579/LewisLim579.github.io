# Lewis Hyeonwoo Lim — 개인 사이트

[lewislim579.github.io](https://lewislim579.github.io)에 배포되는 개인 사이트입니다. Astro 5 + Tailwind 4 + MDX로 만들어졌고, GitHub Pages에서 정적 호스팅됩니다.

## 구조

```
site/
├── public/                    # 정적 파일 (이미지, favicon, robots, 옛 페이지 보존)
│   ├── favicon.svg
│   ├── og-default.svg
│   ├── robots.txt
│   ├── images/                # 프로필 등
│   └── legacy/                # 옛 정적 페이지 그대로 보존 (URL 호환용)
├── src/
│   ├── components/            # Header, Footer, PostCard, Seo, ThemeToggle
│   ├── content/
│   │   ├── posts/             # 글 (Markdown / MDX)
│   │   └── projects/          # 프로젝트 (Markdown / MDX)
│   ├── content.config.ts      # 컬렉션 스키마
│   ├── consts.ts              # 사이트/저자/네비/소셜 메타
│   ├── layouts/BaseLayout.astro
│   ├── pages/                 # 라우트
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── 404.astro
│   │   ├── rss.xml.ts
│   │   ├── posts/
│   │   │   ├── index.astro
│   │   │   └── [...slug].astro
│   │   ├── projects/index.astro
│   │   └── [...alias].astro   # 옛 URL → 새 URL 자동 리디렉트
│   └── styles/global.css      # 디자인 토큰 + prose 스타일
├── astro.config.mjs
├── tsconfig.json
└── package.json
```

## 개발

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # dist/ 에 정적 빌드
npm run preview      # 빌드 결과 미리보기
```

## 새 글 작성

`src/content/posts/` 폴더에 마크다운 파일을 추가하면 됩니다. 파일명이 곧 URL의 슬러그가 됩니다 (예: `2026-06-01-aws-reinvent-2026.md` → `/posts/2026-06-01-aws-reinvent-2026/`).

```markdown
---
title: "글 제목"
description: "검색/소셜에 노출되는 한 줄 요약"
date: 2026-06-01
category: "세미나/컨퍼런스"
tags: ["AWS", "컨퍼런스"]
aliases:                       # 옛 URL이 있다면 여기에 (선택)
  - "/2018/05/01/old-slug/"
---

본문…
```

`draft: true`로 설정하면 빌드에서 제외됩니다.

## 새 프로젝트 추가

`src/content/projects/` 폴더에 마크다운 파일을 추가하세요. `_template.md` 참고.

```markdown
---
title: "프로젝트 이름"
summary: "한 줄 요약"
role: "Software Developer"
period: "2026 – 현재"
stack: ["TypeScript", "Astro", "AWS"]
link: "https://example.com"
repo: "https://github.com/LewisLim579/repo"
featured: true
order: 1                       # 작은 숫자가 위에
---

상세 설명...
```

## GitHub Pages 배포

`.github/workflows/deploy.yml`이 master 브랜치 push 시 자동으로 빌드 + 배포합니다.

**최초 1회 설정**:

1. GitHub 리포지토리 → Settings → Pages
2. Source: **GitHub Actions** 선택
3. master 브랜치에 push하면 워크플로우가 동작

## 옛 URL 호환

기존 Hexo URL을 그대로 살리기 위해 글의 프론트매터에 `aliases`를 선언하면, 빌드 시 그 경로에 meta-refresh 리디렉트 페이지가 생성됩니다. 모든 2018년 글과 AWS Summit 2026 글이 이미 적용되어 있습니다.

| 옛 URL | 새 URL |
|---|---|
| `/2018/01/22/seminar18-1-2/` | `/posts/2018-01-22-seminar18-1-2/` |
| `/2018/02/06/seminar18-2-1/` | `/posts/2018-02-06-seminar18-2-1/` |
| ... | ... |
| `/2026/05/15/aws-summit-seoul-2026-agenda/` | `/posts/2026-05-15-aws-summit-seoul-2026-agenda/` |

AWS Summit 2026의 **전체 세션표** 원본 HTML은 분량이 매우 커서 마크다운 변환 대신 `public/legacy/2026/05/15/aws-summit-seoul-2026-agenda/index.html`로 그대로 보존했습니다. 새 글 안에서 "전체 세션표 보기" 링크로 연결됩니다.

## 테크 스택

- **[Astro 5](https://astro.build)** — 정적 사이트 생성
- **[Tailwind CSS 4](https://tailwindcss.com)** — 유틸리티 + 디자인 토큰
- **[MDX](https://mdxjs.com)** — 마크다운 + 컴포넌트
- **[Shiki](https://shiki.matsu.io)** — 코드 하이라이팅 (라이트/다크 듀얼 테마)
- **[reading-time](https://github.com/ngryman/reading-time)** — 읽는 시간 추정

## 디자인 노트

Vercel / Linear 계열의 미니멀 톤. 흑백 베이스에 파란색 포인트, 그리고 다음 원칙을 따릅니다.

- 본문 폭은 `max-width: 48rem` 정도로 가독성 우선
- 모노스페이스로 메타데이터(날짜, 카테고리, 태그) 표현
- 시스템 prefers-color-scheme 존중 + 수동 토글 가능
- 모션은 짧고 절제: 0.15s ease 정도만 사용
- 폰트는 [Inter](https://rsms.me/inter) (한글은 시스템 폴백)
