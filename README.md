# Lutica Lab

Lutica CANARD의 프로젝트와 개발 기록을 모은 개인 사이트입니다. Svelte와 TypeScript로 작성했으며 GitHub Pages에 정적 사이트로 배포합니다.

## 로컬 실행

Node.js 24에서 아래 명령으로 실행합니다.

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

## 콘텐츠 편집

- 경력, 자격, 프로젝트, 글 목록, 관심 분야, 연락처는 `src/content.ts`에서 편집합니다.
- 한국어와 영어 UI 문구는 `src/locale.ts`에서 편집합니다. 글 본문은 원문 언어로 표시됩니다.
- 글은 현재 발행 대상에서 제외되어 있습니다. 공개할 글과 주소를 확정한 뒤 글 라우트와 사이트맵에 추가합니다.
- 소개 페이지의 **A4 포트폴리오 인쇄** 버튼으로 경력, 공개 프로젝트, 대외 활동,기술 기록을 내용 분량에 맞춰 출력할 수 있습니다. 대외 활동과 기술 글은 `src/portfolio.ts`에서 편집합니다.
- GitHub Pages의 배포 소스는 GitHub Actions입니다. `main`에 푸시하면 워크플로가 타입 검사와 빌드를 실행한 뒤 `dist/`를 배포합니다.

## 검색 및 공유

- 빌드 시 한국어 페이지와 `/en/` 영어 페이지를 정적 HTML로 생성합니다. 기존 공개 해시 주소는 브라우저에서 새 주소로 이동합니다.
- 공개 경로와 사이트 주소는 `src/routes.ts`, 검색·공유 문구는 `src/seo.ts`에서 편집합니다. 사이트맵과 robots.txt는 빌드 시 생성됩니다.
