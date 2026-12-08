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
- 기존 글과 첨부 파일은 배포에 포함되지 않는 `archive/writing/`에 보관합니다. 공개할 글만 직접 골라 `public/Posts/`에 복사하고, 파일명과 대소문자가 일치하는 경로를 `src/content.ts`의 `posts`에 등록합니다. 첫 글을 등록하면 글 메뉴가 나타납니다.
- 소개 페이지의 **A4 포트폴리오 인쇄** 버튼으로 경력, 공개 프로젝트, 대외 활동·기술 기록을 내용 분량에 맞춰 출력할 수 있습니다. 대외 활동과 기술 글은 `src/portfolio.ts`에서 편집합니다.
- GitHub Pages의 배포 소스는 GitHub Actions입니다. `main`에 푸시하면 워크플로가 타입 검사와 빌드를 실행한 뒤 `dist/`를 배포합니다.
