export type Language = 'ko' | 'en'
export type Translated = {
  [K in Language]: string
}

export interface Achievement {
  title: Translated
  detail: Translated
}

export const contacts = [
  { desc: 'Email', link: 'mailto:presan100@gmail.com' },
  { desc: 'Twitter / X', link: 'https://twitter.com/presan100' },
  { desc: 'Twitter / X (VRC)', link: 'https://twitter.com/presan100_VRC' },
  { desc: 'GitHub', link: 'https://github.com/LuticaCANARD' },
  { desc: 'VRChat', link: 'https://vrchat.com/home/user/usr_56863b5f-9906-40c3-ac2a-8008c708488c' },
  { desc: 'Velog', link: 'https://velog.io/@presan100/posts' },
]

export const topics = [
  { id: 'web', label: 'Web', description: { ko: '웹 게임과 팀 웹사이트를 개발했습니다.', en: 'I have built web games and team websites.' } },
  { id: 'aidata', label: 'AI & Data', description: { ko: '게임 시뮬레이션과 기계학습을 공부합니다.', en: 'I study game simulation and machine learning.' } },
  { id: 'network', label: 'Network', description: { ko: '반자율주행 드론 네트워크와 효율적인 게임 서버에 관심이 있습니다.', en: 'I am interested in semi-autonomous drone networks and efficient game servers.' } },
  { id: 'metabus', label: 'VRChat', description: { ko: 'VRChat 월드 기능을 개발하고, 월드와 웹을 연결하는 방법을 정리합니다.', en: 'I build VRChat world features and document ways to connect them to the web.' } },
]

export type Project = {
  title: string
  slug: string
  type: Translated
  description: Translated
  stack: readonly string[]
  repository: string
}

type PublishedProject = Project & { highlights: readonly Translated[] }

export const recentProjects: readonly PublishedProject[] = [
  {
    title: 'L2S1', slug: 'l2s1', repository: 'https://github.com/LuticaCANARD/L2S1', type: { ko: '로컬 AI', en: 'Local AI' },
    description: { ko: '로컬 언어 모델로 분류와 선택을 수행하고, 결과를 타입으로 반환하는 Rust 라이브러리와 CLI입니다.', en: 'A Rust library and CLI that turn local model scores into typed classification and choice results.' },
    stack: ['Rust', 'llama.cpp', 'GGUF'],
    highlights: [
      { ko: 'JSON 상태와 질문을 입력으로 받아 이진 판단, 보기 선택, 순서형 판정을 수행합니다. 설정한 수락 기준에 미달하면 판단을 유보합니다.', en: 'Takes JSON state and a question, then returns binary, choice, or ordinal decisions. It abstains when the configured acceptance policy is not met.' },
      { ko: 'Rust 라이브러리와 CLI를 제공하고, Python,TypeScript,C++에서 사용할 수 있도록 SDK를 공개했습니다.', en: 'Provides a Rust library and CLI with public SDKs for Python, TypeScript, and C++.' },
    ],
  },
  {
    title: 'TextureCocktail', slug: 'texturecocktail', repository: 'https://github.com/LuticaCANARD/TextureCocktail', type: { ko: 'Unity 도구', en: 'Unity tooling' },
    description: { ko: 'Unity 에디터에서 텍스처 색상과 효과를 조정하고, 여러 방향에서 가려지는 폴리곤 후보를 확인하는 도구입니다.', en: 'A Unity Editor tool for adjusting textures and finding potentially hidden polygons from multiple angles.' },
    stack: ['Unity', 'Shaders', 'VRChat'],
    highlights: [
      { ko: 'Unity 에디터에서 조정 결과를 원본과 비교하고 PNG로 저장할 수 있습니다.', en: 'Lets creators compare adjusted textures with the original in the Unity Editor and export the result as PNG.' },
      { ko: '아바타와 오브젝트를 여러 방향에서 검사해 가려진 폴리곤 후보를 찾습니다. VRChat Creator Companion을 통한 설치도 지원합니다.', en: 'Inspects avatars and objects from multiple angles to flag potentially hidden polygons. It can be installed through VRChat Creator Companion.' },
    ],
  },
  {
    title: 'Orca Discord Presence', slug: 'orca-discord-presence', repository: 'https://github.com/LuticaCANARD/orca-discord-presence', type: { ko: '개발 도구', en: 'Developer tooling' },
    description: { ko: 'Orca 에이전트 작업 현황을 Discord 상태에 표시하는 TypeScript 플러그인입니다.', en: 'A TypeScript plugin that shows Orca agent activity in Discord Rich Presence.' },
    stack: ['TypeScript', 'Node.js', 'Discord IPC'],
    highlights: [
      { ko: '작업 중인 에이전트 수와 상태를 Discord Rich Presence에 표시합니다. 표시할 워크스페이스 정보는 공개 범위 설정으로 제어합니다.', en: 'Shows the number and status of working agents in Discord Rich Presence. Privacy settings control how much workspace information is shown.' },
      { ko: 'TypeScript와 Node.js의 로컬 소켓으로 Discord IPC 프로토콜을 구현했습니다.', en: 'Uses TypeScript and Node.js local sockets to communicate with Discord over IPC.' },
    ],
  },
  {
    title: 'Context Generactive Agent', slug: 'context-generactive-ai-agent', repository: 'https://github.com/LuticaCANARD/context-generactive-ai-agent', type: { ko: '로컬 AI', en: 'Local AI' },
    description: { ko: '이전 대화와 프로젝트 기록을 로컬에 보관하고, 필요한 맥락을 찾아 작업을 이어가는 AI 에이전트입니다.', en: 'A local AI agent that retrieves context from stored conversations and project notes to resume work.' },
    stack: ['AI agents', 'Local storage'],
    highlights: [
      { ko: '여러 프로젝트의 기록을 관리하고, 되찾은 맥락이 어느 대화나 작업에서 나온 것인지 확인할 수 있습니다.', en: 'Manages records for multiple projects and lets users trace recalled context back to its source conversation or task.' },
      { ko: '기존 Codex CLI와 Claude Code의 대화를 가져와 이어서 작업할 수 있습니다.', en: 'Imports existing Codex CLI and Claude Code conversations so work can continue from that context.' },
    ],
  },
  {
    title: 'skid-pipe', slug: 'skid-pipe', repository: 'https://github.com/LuticaCANARD/skid-pipe', type: { ko: '시스템 라이브러리', en: 'Systems library' },
    description: { ko: '임베디드, WebAssembly, 네이티브 환경에서 상태를 유지하는 연산 단계를 조합하는 Rust 라이브러리입니다.', en: 'A Rust library for composing stateful processing stages across embedded, WebAssembly, and native targets.' },
    stack: ['Rust', 'no_std', 'WebAssembly'],
    highlights: [
      { ko: '센서 전처리, 필터, 모델 전후처리를 상태를 유지하는 연산 단계로 조합합니다.', en: 'Composes sensor preprocessing, filters, and model pre- and post-processing as stateful stages.' },
      { ko: 'Rust의 core로 구동되는 기본 라이브러리는 조합 단계에서 메모리를 할당하지 않습니다. 입출력은 호출자가 담당합니다.', en: 'The core-only library composes stages without allocating memory. The caller handles device I/O.' },
    ],
  },
]

interface AchievementGroup {
  heading: Translated
  achievements: readonly Achievement[]
}

type Experience = {
  organization: string
  website?: string
  period: Translated
  role: Translated
  summary?: Translated
} & (
    | { projects: readonly Achievement[]; projectGroups?: never }
    | { projectGroups: readonly AchievementGroup[]; projects?: never }
  )

export const experience: readonly Experience[] = [
  {
    organization: '비바시티 / Vivacity',
    period: { ko: '2025.05 ~ 현재', en: 'May 2025 ~ present' },
    role: { ko: '플랫폼,인프라 엔지니어', en: 'Platform / Infrastructure Engineer' },
    summary: {
      ko: '게임 커뮤니티 분석 SaaS Diimsum의 첫 고객을 확보하고 여러 PoC를 진행했습니다. 제품 백엔드, 사내 업무 도구와 AI 에이전트 공용 데이터 플랫폼, AWS,Azure 배포,운영 인프라를 구축하고 운영했습니다.',
      en: 'Secured Diimsum’s first customer and ran multiple proofs of concept for the game community analytics SaaS. Built and operated the product backend, a shared data platform for internal tools and AI agents, and deployment and operations infrastructure across AWS and Azure.',
    },
    projectGroups: [
      {
        heading: { ko: '태스크 안정성', en: 'Task reliability' },
        achievements: [
          {
            title: { ko: '데이터 정합성을 위한 누락 항목 추적', en: 'Tracking missing records for data integrity' },
            detail: { ko: '일시적 오류로 처리되지 않은 게시물을 개별 기록해 다음 실행에서 다시 처리하도록 했습니다. 작업이 중단돼도 처리 결과를 남겨 Datadog 지표로 플랫폼별 실패 추세를 파악하고, 로그로 영향을 받은 채널을 확인할 수 있게 했습니다.', en: 'I tracked posts that failed to process so the next run could retry them. Processing outcomes were recorded even when a job stopped. Datadog metrics showed failure trends by platform, and logs identified affected channels. Production alert delivery and the effect on missing-record rates remain unverified.' },
          },
        ],
      },
      {
        heading: { ko: '성능,데이터베이스', en: 'Performance and databases' },
        achievements: [
          {
            title: { ko: 'PostgreSQL 키워드 대시보드 쿼리 11.9초 → 0.3초', en: 'Cut a PostgreSQL keyword dashboard query from 11.9s to 0.3s' },
            detail: { ko: '집계 대상을 먼저 좁히고 부분 인덱스를 적용해 특정 게임 피드백 7,525건의 쿼리 결과 해시 일치를 확인했습니다. 별도 키워드 배치는 2,000건 제한 테스트에서 91초 → 0.77초로 줄었습니다.', en: 'Filtered input before aggregation and added a partial index. Result hashes matched on 7,525 feedback records for one game. A separate keyword batch went from 91s to 0.77s in a 2,000-record capped test.' },
          },
          {
            title: { ko: '하위호환 PostgreSQL 마이그레이션 및 ECS 배포 장애 해결', en: 'Made a PostgreSQL migration backward-compatible and fixed an ECS deployment failure' },
            detail: { ko: '댓글 수 필드를 이전하면서 구,신 버전의 공존을 위해 이중 쓰기와 하위호환 읽기를 설계했습니다. 최대 약 130만 행을 5,000행씩 처리하는 백필을 구현하고, 10분을 넘긴 ECS 마이그레이션이 실패로 판정되는 문제를 수정했습니다.', en: 'Designed dual writes and backward-compatible reads so old and new versions could coexist during a comment-count migration. Implemented a backfill for up to roughly 1.3 million rows in batches of 5,000 and fixed ECS deployments falsely marking migrations over ten minutes as failures.' },
          },
          {
            title: { ko: 'API 평균 응답 19초 → 35ms, 5xx 오류 48,000건 → 0건', en: 'Reduced average API response from 19s to 35ms and 5xx errors from 48,000 to zero in the measured period' },
            detail: { ko: '애플리케이션과 PostgreSQL 사이의 리전 간 지연을 실측해 서울 리전으로 통합했습니다. Prisma 연결 풀이 3개로 제한된 병목을 해소하고, 오토스케일링과 인스턴스 크기를 실제 부하에 맞췄습니다. 오류 건수는 개선 전후 측정 구간의 비교입니다.', en: 'Measured cross-region latency between the application and PostgreSQL and consolidated them in Seoul. Fixed a Prisma connection pool capped at three connections and tuned autoscaling and instance sizing to the observed load. The error counts compare the measurement windows before and after the changes.' },
          },
        ],
      },
      {
        heading: { ko: '클라우드 인프라,배포 자동화', en: 'Cloud infrastructure and deployment automation' },
        achievements: [
          {
            title: { ko: 'Terraform,ECS 운영 자동화 및 RDS 복구 훈련', en: 'Automated AWS operations with Terraform and ECS and ran an RDS recovery drill' },
            detail: { ko: 'ECS/Fargate 전환과 Terraform,GitHub Actions,CodeDeploy 도입으로 수동 배포,환경 관리 시간은 약 50%, 월 인프라 비용은 약 33% 줄어든 것으로 추정했습니다. Deep Dive 장애 대응 사례는 약 3시간 → 1시간으로 단축했습니다. RDS 훈련에서 복원 가능 시점 지연 6분 31초, 복원,데이터 검증 22분 46초를 측정했습니다.', en: 'Moved workloads to ECS/Fargate and introduced Terraform, GitHub Actions, and CodeDeploy. Operational estimates showed about 50% less manual deployment and environment management time and 33% lower monthly infrastructure costs. One Deep Dive incident response went from about three hours to one. An RDS drill measured 6m 31s of lag in the latest restorable point and 22m 46s for restoration and data validation.' },
          },
          {
            title: { ko: '운영 DB 스키마 이력 7건 정합화 및 안전한 롤아웃', en: 'Reconciled seven production schema changes and gated application rollout on migration success' },
            detail: { ko: '운영 RDS 스키마와 Prisma 이력을 대조해 이미 적용된 변경 7건을 DDL 재실행 없이 정합화했습니다. CodePipeline에서 앱과 같은 빌드 이미지 digest로 전용 ECS 마이그레이션을 실행하고, 성공한 경우에만 앱을 배포하도록 구성했습니다.', en: 'Reconciled seven already-applied changes between production RDS and Prisma history without rerunning DDL. CodePipeline runs a dedicated ECS migration with the same build image digest as the app and deploys the app only after migration succeeds.' },
          },
          {
            title: { ko: '13개 서비스 배포 코드 2,767줄 → 1,164줄(약 58% 감소)', en: 'Cut deployment code for 13 services from 2,767 to 1,164 lines (about 58%)' },
            detail: { ko: '서비스별 GitHub Actions 설정을 재사용 워크플로로 통합해 배포 정책과 AWS 인증을 중앙에서 관리하도록 바꿨으며, 13개 서비스 중 12개에 적용했습니다.', en: 'Consolidated GitHub Actions settings into reusable workflows for centralized deployment policies and AWS authentication, then rolled the change out to 12 of 13 services.' },
          },
        ],
      },
      {
        heading: { ko: '보안,AI 데이터 플랫폼,고객 연동', en: 'Security, AI data platform, and customer integrations' },
        achievements: [
          {
            title: { ko: 'IAM 사용자 폐기 및 역할,SSO 기반 접근 전환', en: 'Replaced legacy IAM users with roles and SSO' },
            detail: { ko: '담당 환경에서 기존 IAM 사용자를 폐기하고, EC2에는 IAM 역할을, 사용자 접근에는 AWS IAM Identity Center(SSO)를 적용했습니다. IAM 구성은 Terraform으로 관리하고 개발 환경 접근에 Tailscale을 도입했습니다.', en: 'Retired legacy IAM users in the environment I managed. Moved EC2 access to IAM roles and user access to AWS IAM Identity Center (SSO). Managed IAM configuration in Terraform and introduced Tailscale for development access.' },
          },
          {
            title: { ko: 'SOC 2 Type I 대응 KV → PostgreSQL 이전 리허설: 359행 차이 0건', en: 'Rehearsed a KV-to-PostgreSQL migration for SOC 2 Type I readiness: zero differences across 359 rows' },
            detail: { ko: '할 일,회고,리뷰를 통째로 덮어쓰던 KV 구조를 항목 단위 API와 PostgreSQL 테이블로 재설계해 사내 웹 도구와 MCP AI 에이전트가 데이터를 공유하도록 했습니다. 운영에서 추출한 359행으로 백필을 리허설하고, 원래 KV 형식으로 역변환한 결과를 원본과 비교해 차이 0건을 확인했습니다.', en: 'Redesigned whole-document KV storage for tasks, retrospectives, and reviews as item-level APIs and PostgreSQL tables shared by internal web tools and MCP AI agents. Rehearsed the backfill with 359 rows extracted from production, reconstructed the original KV format, and found zero differences.' },
          },
          {
            title: { ko: 'Deep Dive 자연어 SQL에 권한 제한을 적용하고 커뮤니티 지표 통합', en: 'Scoped Deep Dive’s natural-language SQL by permission and unified community metrics' },
            detail: { ko: 'pgvector 기반 RAG와 자연어→SQL을 구현하고, 실행 전 SQL 구조 검사와 PostgreSQL 행 수준 보안(RLS)으로 조회 범위를 제한했습니다. 추천,비추천,조회수를 공통 필드로 맞추고, 기존 값 보강과 읽기 권한 보존을 테스트했습니다.', en: 'Implemented pgvector-backed RAG and natural-language SQL with pre-execution SQL structure checks and PostgreSQL row-level security. Normalized upvotes, downvotes, and views and tested backfilling existing values and preserving read permissions.' },
          },
        ],
      },
    ],
  },
  {
    organization: '나노인터렉티브 / Nano Interactive',
    period: { ko: '2022.04 ~ 2025.04', en: 'Apr 2022 ~ Apr 2025' },
    role: { ko: '게임,풀스택 엔지니어', en: 'Game / Full-stack Engineer' },
    projects: [
      {
        title: { ko: '동일 부하에서 전투 처리 성능 약 5배 향상', en: 'Improved combat processing performance by about 5× under the same load' },
        detail: { ko: '동시 요청 시 PHP,PostgreSQL 동기 처리 구간에서 지연이 누적되는 원인을 분석하고 Node.js,Redis 기반으로 전환했습니다. 전투 결과는 서버에서 검증하도록 구현했습니다.', en: 'Traced latency under concurrent requests to synchronous PHP/PostgreSQL processing and moved the workload to Node.js and Redis. Implemented server-side validation of combat results.' },
      },
      {
        title: { ko: 'ConquerX2 채팅과 운영 도구 개선', en: 'Improved ConquerX2 chat and live operations tools' },
        detail: { ko: 'ConquerX2와 Crypto Conquer의 개발,운영에 참여했습니다. ConquerX2의 채팅 구조를 재설계하고, 운영팀이 문의 대응과 밸런스 조정에 필요한 데이터를 직접 조회할 수 있는 관리 도구를 개발했습니다.', en: 'Contributed to development and operations for ConquerX2 and Crypto Conquer. Redesigned ConquerX2 chat and built admin tools that let the operations team retrieve data for player support and balance changes.' },
      },
      {
        title: { ko: 'Unity 클라이언트 마이그레이션과 모바일 RTS 개발', en: 'Migrated the Unity client and developed a mobile RTS' },
        detail: { ko: 'Unity 2018 프로젝트를 Unity 2022로 이전하고 NGUI를 UGUI로 전환했습니다. 모바일 RTS의 3D 그래픽 최적화와 실시간 전투 구현에도 참여했습니다.', en: 'Migrated a Unity 2018 project to Unity 2022 and replaced NGUI with UGUI. Also worked on 3D optimization and real-time combat for a mobile RTS.' },
      },
    ],
  },
  {
    organization: '힐버트로보틱스 / Hilbert Robotics',
    website: 'https://hilbert-robotics.com/',
    period: { ko: '2024 ~ 현재', en: '2024 ~ present' },
    role: { ko: '등기감사 , 기술 자문 및 개발 기여', en: 'Statutory Auditor , Technical Advisor and Contributor' },
    summary: { ko: '회사 웹사이트의 검색 엔진 최적화(SEO) 업무에도 참여했습니다.', en: 'Also contributed to search engine optimization (SEO) for the company website.' },
    projects: [
      {
        title: { ko: '자체 인프라에서 약 3초 지연의 실시간 영상 스트리밍', en: 'Built a self-hosted live video pipeline with about three seconds of latency' },
        detail: { ko: 'FFmpeg 기반 영상 스트리밍 파이프라인을 구축하고, 로봇 노드 간 실시간 통신 시스템 개발에 기여했습니다.', en: 'Built an FFmpeg-based video streaming pipeline and contributed to real-time communication between robot nodes.' },
      },
    ],
  },
  {
    organization: '나루메이트 / Naru Mate',
    website: 'http://naru-mate.com/',
    period: { ko: '2026.06 ~ 현재', en: 'Jun 2026 ~ present' },
    role: { ko: '기술 자문', en: 'Technical Advisor' },
    projects: [
      {
        title: { ko: '초기 서버,배포,도메인 구조 설계', en: 'Designed the initial hosting, deployment, and domain setup' },
        detail: { ko: '외국인 유학생과 장기 체류자의 한국 정착을 돕는 웹 플랫폼에서 AWS Elastic Beanstalk, Cloudflare DNS, CI를 기반으로 초기 인프라를 설계했습니다.', en: 'Designed the initial infrastructure with AWS Elastic Beanstalk, Cloudflare DNS, and CI for a platform helping international students and long-term residents settle in Korea.' },
      },
      {
        title: { ko: '사용자 1인당 운영비 산정', en: 'Estimated operating cost per user' },
        detail: { ko: '소스코드 정적 분석과 공개 단가를 바탕으로 운영비를 다시 계산했습니다. 인프라 비용에 PG 가입비, 에스크로 수수료, 알림톡 비용을 더해 사용자 단위로 환산했습니다.', en: 'Recalculated operating costs using static source analysis and published rates. Included payment gateway enrollment, escrow, and messaging fees alongside infrastructure costs in the per-user estimate.' },
      },
    ],
  },
]

export const qualifications = [
  { name: { ko: '정보처리기사', en: 'Engineer Information Processing' }, issuer: 'HRD Korea', date: '2025-09' },
  { name: { ko: '일본어능력시험 JLPT N2', en: 'Japanese-Language Proficiency Test N2' }, issuer: 'The Japan Foundation', date: '2021-02' },
] as const

export const categories = {
  vrchat: { ko: 'VRChat', en: 'VRChat' },
  development: { ko: '개발', en: 'Development' },
  study: { ko: '학습 노트', en: 'Study notes' },
  journal: { ko: '회고', en: 'Journal' },
} as const

export type Category = keyof typeof categories

export interface Post {
  slug: string
  title: string
  category: Category
  description?: string
}

export const posts: readonly Post[] = []
