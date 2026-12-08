export type Language = 0 | 1
export type Translated = readonly [korean: string, english: string]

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
  { id: 'web', label: 'Web', description: ['웹 게임과 팀 웹사이트를 개발했습니다.', 'I have built web games and team websites.'] },
  { id: 'aidata', label: 'AI & Data', description: ['게임 시뮬레이션과 기계학습을 공부합니다.', 'I study game simulation and machine learning.'] },
  { id: 'network', label: 'Network', description: ['반자율주행 드론 네트워크와 효율적인 게임 서버에 관심이 있습니다.', 'I am interested in semi-autonomous drone networks and efficient game servers.'] },
  { id: 'metabus', label: 'VRChat', description: ['VRChat 월드 기능을 개발하고, 월드와 웹을 연결하는 방법을 정리합니다.', 'I build VRChat world features and document ways to connect them to the web.'] },
]

export type Project = {
  title: string
  slug: string
  type: Translated
  description: Translated
  stack: readonly string[]
  note?: string
} & (
  | { file: string; repository?: never }
  | { repository: string; file?: never }
)

type PublishedProject = Extract<Project, { repository: string }> & { highlights: readonly Translated[] }

export const recentProjects: readonly PublishedProject[] = [
  {
    title: 'L2S1', slug: 'l2s1', repository: 'https://github.com/LuticaCANARD/L2S1', type: ['로컬 AI', 'Local AI'],
    description: ['로컬 언어 모델로 분류와 선택을 수행하고, 결과를 타입으로 반환하는 Rust 라이브러리와 CLI입니다.', 'A Rust library and CLI that turn local model scores into typed classification and choice results.'],
    stack: ['Rust', 'llama.cpp', 'GGUF'],
    highlights: [
      ['JSON 상태와 질문을 입력으로 받아 이진 판단, 보기 선택, 순서형 판정을 수행합니다. 설정한 수락 기준에 미달하면 판단을 유보합니다.', 'Takes JSON state and a question, then returns binary, choice, or ordinal decisions. It abstains when the configured acceptance policy is not met.'],
      ['Rust 라이브러리와 CLI를 제공하고, Python·TypeScript·C++에서 사용할 수 있도록 SDK를 공개했습니다.', 'Provides a Rust library and CLI with public SDKs for Python, TypeScript, and C++.'],
    ],
  },
  {
    title: 'TextureCocktail', slug: 'texturecocktail', repository: 'https://github.com/LuticaCANARD/TextureCocktail', type: ['Unity 도구', 'Unity tooling'],
    description: ['Unity 에디터에서 텍스처 색상과 효과를 조정하고, 여러 방향에서 가려지는 폴리곤 후보를 확인하는 도구입니다.', 'A Unity Editor tool for adjusting textures and finding potentially hidden polygons from multiple angles.'],
    stack: ['Unity', 'Shaders', 'VRChat'],
    highlights: [
      ['Unity 에디터에서 조정 결과를 원본과 비교하고 PNG로 저장할 수 있습니다.', 'Lets creators compare adjusted textures with the original in the Unity Editor and export the result as PNG.'],
      ['아바타와 오브젝트를 여러 방향에서 검사해 가려진 폴리곤 후보를 찾습니다. VRChat Creator Companion을 통한 설치도 지원합니다.', 'Inspects avatars and objects from multiple angles to flag potentially hidden polygons. It can be installed through VRChat Creator Companion.'],
    ],
  },
  {
    title: 'Orca Discord Presence', slug: 'orca-discord-presence', repository: 'https://github.com/LuticaCANARD/orca-discord-presence', type: ['개발 도구', 'Developer tooling'],
    description: ['Orca 에이전트 작업 현황을 Discord 상태에 표시하는 TypeScript 플러그인입니다.', 'A TypeScript plugin that shows Orca agent activity in Discord Rich Presence.'],
    stack: ['TypeScript', 'Node.js', 'Discord IPC'],
    highlights: [
      ['작업 중인 에이전트 수와 상태를 Discord Rich Presence에 표시합니다. 표시할 워크스페이스 정보는 공개 범위 설정으로 제어합니다.', 'Shows the number and status of working agents in Discord Rich Presence. Privacy settings control how much workspace information is shown.'],
      ['TypeScript와 Node.js의 로컬 소켓으로 Discord IPC 프로토콜을 구현했습니다.', 'Uses TypeScript and Node.js local sockets to communicate with Discord over IPC.'],
    ],
  },
  {
    title: 'Context Generactive Agent', slug: 'context-generactive-ai-agent', repository: 'https://github.com/LuticaCANARD/context-generactive-ai-agent', type: ['로컬 AI', 'Local AI'],
    description: ['이전 대화와 프로젝트 기록을 로컬에 보관하고, 필요한 맥락을 찾아 작업을 이어가는 AI 에이전트입니다.', 'A local AI agent that retrieves context from stored conversations and project notes to resume work.'],
    stack: ['AI agents', 'Local storage'],
    highlights: [
      ['여러 프로젝트의 기록을 관리하고, 되찾은 맥락이 어느 대화나 작업에서 나온 것인지 확인할 수 있습니다.', 'Manages records for multiple projects and lets users trace recalled context back to its source conversation or task.'],
      ['기존 Codex CLI와 Claude Code의 대화를 가져와 이어서 작업할 수 있습니다.', 'Imports existing Codex CLI and Claude Code conversations so work can continue from that context.'],
    ],
  },
  {
    title: 'skid-pipe', slug: 'skid-pipe', repository: 'https://github.com/LuticaCANARD/skid-pipe', type: ['시스템 라이브러리', 'Systems library'],
    description: ['임베디드, WebAssembly, 네이티브 환경에서 상태를 유지하는 연산 단계를 조합하는 Rust 라이브러리입니다.', 'A Rust library for composing stateful processing stages across embedded, WebAssembly, and native targets.'],
    stack: ['Rust', 'no_std', 'WebAssembly'],
    highlights: [
      ['센서 전처리, 필터, 모델 전후처리를 상태를 유지하는 연산 단계로 조합합니다.', 'Composes sensor preprocessing, filters, and model pre- and post-processing as stateful stages.'],
      ['Rust의 core로 구동되는 기본 라이브러리는 조합 단계에서 메모리를 할당하지 않습니다. 입출력은 호출자가 담당합니다.', 'The core-only library composes stages without allocating memory. The caller handles device I/O.'],
    ],
  },
]

interface Experience {
  organization: string
  period: Translated
  role: Translated
  summary?: Translated
  projects: readonly Achievement[]
}

export const experience: readonly Experience[] = [
  {
    organization: '비바시티 · Vivacity',
    period: ['2025.05–현재', 'May 2025–present'],
    role: ['플랫폼·인프라 엔지니어', 'Platform / Infrastructure Engineer'],
    summary: [
      '고객용 게임 커뮤니티 분석 SaaS(Diimsum)의 첫 고객 확보·PoC와 사내 업무 도구·AI 에이전트 공용 데이터 플랫폼을 함께 담당하며, 제품 백엔드와 AWS·Azure 배포·운영 인프라를 구축했습니다.',
      'Owned product backend and AWS/Azure deployment and operations infrastructure across both the customer-facing game community analytics SaaS (Diimsum, from first customer through multiple PoCs) and an internal platform enabling staff tools and AI agents to share the same data.',
    ],
    projects: [
      {
        title: ['API 평균 응답 19초 → 35ms, 5xx 오류 48,000건 → 0건', 'Average API response 19s to 35ms, with 5xx errors falling from 48,000 to zero'],
        detail: ['애플리케이션과 PostgreSQL 간 리전 간 네트워크 지연을 실측해 서울 리전으로 통합했습니다. Prisma 연결 풀이 3개로 제한된 병목을 찾아 풀 크기를 조정하고, 오토스케일링 설정과 인스턴스 크기를 실제 부하에 맞췄습니다.', 'Measured cross-region latency between the application and PostgreSQL and consolidated them in Seoul. Found a Prisma connection pool capped at three connections, adjusted its size, and tuned autoscaling and instance sizing to the observed load.'],
      },
      {
        title: ['Terraform·ECS 기반 AWS 운영 자동화 및 복구 훈련', 'Automated AWS operations with Terraform/ECS and measured recovery'],
        detail: ['ECS/Fargate 전환과 Terraform·GitHub Actions·CodeDeploy 도입으로 수동 배포·환경 관리 시간은 약 50%, 월 인프라 비용은 약 33% 절감으로 추정했습니다. Deep Dive 장애 대응 사례에서 복구 시간을 약 3시간 → 1시간으로 단축했고, RDS 복구 훈련에서 복원 가능 시점 지연 6분 31초, 복원·데이터 검증 22분 46초를 측정했습니다.', 'Moved workloads to ECS/Fargate and adopted Terraform, GitHub Actions, and CodeDeploy, estimating roughly 50% less manual deployment and environment management time and 33% lower monthly infrastructure cost. Cut one Deep Dive incident response from about three hours to one, and measured 6m 31s of restorable-point lag and 22m 46s for restore and data validation in an RDS drill.'],
      },
      {
        title: ['PostgreSQL 키워드 대시보드 쿼리 11.9초 → 0.3초', 'Cut a PostgreSQL keyword dashboard query from 11.9s to 0.3s'],
        detail: ['집계 대상을 먼저 좁히고 부분 인덱스를 적용해, 특정 게임 피드백 7,525건에서 쿼리 결과 해시가 일치하는 것을 확인했습니다. 별도 키워드 배치는 2,000건 제한 테스트에서 91초 → 0.77초(캐시 미적중 시 10초)로 단축했습니다.', 'Filtered input rows before aggregation and added a partial index, verifying identical result hashes on 7,525 feedback records for one game. Cut a separate 2,000-record capped keyword batch test from 91s to 0.77s (10s with an empty cache).'],
      },
      {
        title: ['운영 DB 스키마·이력 정합화 및 Terraform·ECS 배포 자동화', 'Reconciled production DB schema history and automated Terraform/ECS deployments'],
        detail: ['운영 RDS 실제 스키마와 Prisma 이력을 대조해 이미 적용된 변경 7건을 DDL 재실행 없이 이력만 정합화하고, CodePipeline에 동일 빌드 이미지 digest를 고정한 전용 ECS 마이그레이션 단계를 넣어 DB 변경 성공 시에만 앱이 배포되도록 구성했습니다. 파이프라인의 이미지 리비전 갱신과 Terraform 환경변수·시크릿 변경이 충돌하던 문제도 수정해 두 서비스의 운영 롤아웃 완료와 재실행 Terraform plan 무변경을 확인했습니다.', 'Reconciled seven already-applied changes between production RDS and Prisma history without re-running DDL, and added a dedicated ECS migration stage in CodePipeline pinned to the same build image digest so application rollout runs only after DB migration succeeds. Also fixed a conflict where Terraform environment and secret updates were dropped during pipeline image revisions, confirming production rollouts for both services and a clean zero-change Terraform plan.'],
      },
      {
        title: ['IAM User 전면 폐기 및 EC2 Role·AWS IAM Identity Center(SSO) 전환', 'Retired all IAM users in favor of EC2 IAM roles and AWS IAM Identity Center (SSO)'],
        detail: ['기존 IAM User를 모두 폐기하고, 기존 IAM 접근을 EC2 IAM Role 기반 제어와 AWS IAM Identity Center(SSO)로 전환했으며 IAM 구성을 Terraform으로 관리했습니다. 개발 환경 접근과 관리를 위해 Tailscale을 도입했습니다.', 'Retired all IAM users, replaced legacy IAM access with EC2 IAM role-based access control and AWS IAM Identity Center (SSO), and managed IAM configuration with Terraform. Proposed and introduced Tailscale for development environment access.'],
      },
      {
        title: ['13개 서비스 배포 코드 2,767줄 → 1,164줄', 'Reduced deployment code for 13 services from 2,767 to 1,164 lines'],
        detail: ['서비스별 GitHub Actions 설정을 재사용 워크플로로 통합해 배포 정책과 AWS 인증을 중앙 관리하도록 바꿨고, 13개 서비스 중 12개에 적용했습니다.', 'Consolidated GitHub Actions settings into reusable workflows to centralize deployment policy and AWS authentication across 12 of 13 services.'],
      },
      {
        title: ['SOC 2 Type I 대응 데이터 KV → PostgreSQL 이전 리허설(359행 차이 0건)', 'SOC 2 Type I KV-to-PostgreSQL migration rehearsal (0 diffs across 359 rows)'],
        detail: ['SOC 2 Type I 대응의 일환으로, 할 일·회고·리뷰를 통째로 덮어쓰던 KV 저장 구조를 항목 단위 API와 PostgreSQL 테이블로 전환해 사내 웹 도구와 MCP AI 에이전트가 같은 데이터를 읽고 쓰도록 재설계했습니다. 운영에서 추출한 359행으로 백필을 리허설해 원래 KV 형태로 역복원한 결과와 원본 간 차이 0건을 검증했습니다.', 'As part of SOC 2 Type I readiness, replaced whole-overwrite KV storage for tasks, retrospectives, and reviews with item-level APIs and PostgreSQL tables shared by internal web tools and MCP AI agents. Rehearsed the backfill on 359 rows extracted from production and verified zero differences when reconstructed back to the original KV format.'],
      },
      {
        title: ['하위호환 PostgreSQL 마이그레이션 및 ECS 배포 장애 해결', 'Backward-compatible PostgreSQL migration and ECS deployment fix'],
        detail: ['댓글 수 필드를 이전하면서 구·신 버전이 공존할 수 있도록 이중 쓰기와 하위호환 읽기를 설계하고, 최대 약 130만 행을 5,000행씩 처리하는 배치 백필을 구현했습니다. 10분을 넘긴 ECS 마이그레이션이 실패로 판정되던 배포 문제를 수정해 운영 워크플로 통과를 확인했습니다.', 'Designed dual writes and backward-compatible reads so old and new versions could coexist during a comment-count migration, with a 5,000-row batched backfill covering up to roughly 1.3 million rows. Fixed ECS deployments falsely marking migrations over ten minutes as failures and verified the production workflow run.'],
      },
      {
        title: ['권한 제한 자연어 SQL(pgvector RAG · RLS) 및 커뮤니티 지표 통합', 'Permission-scoped natural-language SQL (pgvector RAG, RLS) and unified community metrics'],
        detail: ['pgvector 기반 RAG와 자연어→SQL을 구현하고, 실행 전 SQL 구조 검사와 PostgreSQL 행 단위 보안(RLS)으로 조회 범위를 제한했습니다. 커뮤니티별 추천·비추천·조회수를 공통 필드로 정규화하고 기존 값 보강과 읽기 권한 보존을 검증했습니다.', 'Implemented pgvector-backed RAG and natural-language SQL, restricting query scope with pre-execution SQL structure validation and PostgreSQL row-level security (RLS). Normalized upvotes, downvotes, and views across communities and tested value enrichment and read-permission preservation.'],
      },
    ],
  },
  {
    organization: '나노인터렉티브 · Nano Interactive',
    period: ['2022.04–2025.04', 'Apr 2022–Apr 2025'],
    role: ['게임·풀스택 엔지니어', 'Game / Full-stack Engineer'],
    projects: [
      {
        title: ['동일 부하에서 전투 처리 성능 약 5배 향상', 'Improved combat processing performance by about 5× under the same load'],
        detail: ['동시 요청 시 PHP·PostgreSQL 동기 처리 구간에서 지연이 누적되는 원인을 분석하고 Node.js·Redis 기반으로 전환했습니다. 전투 결과는 서버에서 검증하도록 구현했습니다.', 'Traced latency under concurrent requests to synchronous PHP/PostgreSQL processing and moved the workload to Node.js and Redis. Implemented server-side validation of combat results.'],
      },
      {
        title: ['ConquerX2 채팅과 운영 도구 개선', 'Improved ConquerX2 chat and live operations tools'],
        detail: ['ConquerX2와 Crypto Conquer의 개발·운영에 참여했습니다. ConquerX2의 채팅 구조를 재설계하고, 운영팀이 문의 대응과 밸런스 조정에 필요한 데이터를 직접 조회할 수 있는 관리 도구를 개발했습니다.', 'Contributed to development and operations for ConquerX2 and Crypto Conquer. Redesigned ConquerX2 chat and built admin tools that let the operations team retrieve data for player support and balance changes.'],
      },
      {
        title: ['Unity 클라이언트 마이그레이션과 모바일 RTS 개발', 'Migrated the Unity client and developed a mobile RTS'],
        detail: ['Unity 2018 프로젝트를 Unity 2022로 이전하고 NGUI를 UGUI로 전환했습니다. 모바일 RTS의 3D 그래픽 최적화와 실시간 전투 구현, Python·Flask 기반 Conquer AI Simulator 개발에도 참여했습니다.', 'Migrated a Unity 2018 project to Unity 2022 and replaced NGUI with UGUI. Also worked on 3D optimization and real-time combat for a mobile RTS and on the Python/Flask Conquer AI Simulator.'],
      },
    ],
  },
  {
    organization: '나루메이트 · Naru Mate',
    period: ['2026.06–현재', 'Jun 2026–present'],
    role: ['기술 자문', 'Technical Advisor'],
    projects: [
      {
        title: ['초기 서버·배포·도메인 구조 설계', 'Designed the initial hosting, deployment, and domain setup'],
        detail: ['외국인 유학생과 장기 체류자의 한국 정착을 돕는 웹 플랫폼에서 AWS Elastic Beanstalk, Cloudflare DNS, CI를 기반으로 초기 인프라를 설계했습니다.', 'Designed the initial infrastructure with AWS Elastic Beanstalk, Cloudflare DNS, and CI for a platform helping international students and long-term residents settle in Korea.'],
      },
      {
        title: ['사용자 1인당 운영비 산정', 'Estimated operating cost per user'],
        detail: ['소스코드 정적 분석과 공개 단가를 바탕으로 운영비를 다시 계산했습니다. 인프라 비용에 PG 가입비, 에스크로 수수료, 알림톡 비용을 더해 사용자 단위로 환산했습니다.', 'Recalculated operating costs using static source analysis and published rates. Included payment gateway enrollment, escrow, and messaging fees alongside infrastructure costs in the per-user estimate.'],
      },
    ],
  },
  {
    organization: '힐버트로보틱스 · Hilbert Robotics',
    period: ['2024–현재', '2024–present'],
    role: ['등기감사 · 기술 자문 및 개발 기여', 'Statutory Auditor · Technical Advisor and Contributor'],
    projects: [
      {
        title: ['자체 인프라에서 약 3초 지연의 실시간 영상 스트리밍', 'Built a self-hosted live video pipeline with about three seconds of latency'],
        detail: ['FFmpeg 기반 영상 스트리밍 파이프라인을 구축하고, 로봇 노드 간 실시간 통신 시스템 개발에 기여했습니다.', 'Built an FFmpeg-based video streaming pipeline and contributed to real-time communication between robot nodes.'],
      },
    ],
  },
]

export const qualifications = [
  { name: ['정보처리기사', 'Engineer Information Processing'], issuer: 'HRD Korea', date: '2025-09' },
  { name: ['일본어능력시험 JLPT N2', 'Japanese-Language Proficiency Test N2'], issuer: 'The Japan Foundation', date: '2021-02' },
] as const

export const pastProjects: readonly Project[] = [
  {
    title: 'Age of Galaxy 2', slug: 'age-of-galaxy-2', file: 'AOG2', type: ['게임', 'Game'],
    description: ['Unity로 개발한 3D 모바일 게임 프로젝트.', 'A 3D mobile game project built with Unity.'],
    stack: ['Unity', 'C#', 'PHP', 'PostgreSQL'],
  },
  {
    title: 'Luneer', slug: 'luneer', file: 'Luneer_site', type: ['웹', 'Web'],
    description: ['SvelteKit으로 제작한 팀 Luneer의 공식 웹사이트.', 'The official Team Luneer website, built with SvelteKit.'],
    stack: ['SvelteKit', 'JavaScript'],
  },
  {
    title: 'Lathion', slug: 'lathion', file: 'Lathion', type: ['게임 서버', 'Game server'],
    description: ['FastAPI 기반 게임 서버와 Unity를 사용한 팀 프로젝트.', 'A team project with a FastAPI game server and Unity.'],
    stack: ['Python', 'FastAPI', 'Unity'],
    note: 'Lathion_pj1',
  },
  {
    title: 'Crypto Conquer', slug: 'crypto-conquer', file: 'cryptoconquer', type: ['웹 게임', 'Web game'],
    description: ['JavaScript와 PHP로 개발한 웹 게임 프로젝트.', 'A web game project developed with JavaScript and PHP.'],
    stack: ['JavaScript', 'PHP', 'PostgreSQL'],
  },
  {
    title: 'Conquer AI Simulator', slug: 'conquer-ai-simulator', file: 'conquer_api', type: ['시뮬레이션', 'Simulation'],
    description: ['Python과 Flask를 사용한 Conquer 시뮬레이션 프로젝트.', 'A Conquer simulation project using Python and Flask.'],
    stack: ['Python', 'Flask', 'Docker', 'PostgreSQL'],
  },
]

export const categories = {
  vrchat: ['VRChat', 'VRChat'],
  development: ['개발', 'Development'],
  study: ['학습 노트', 'Study notes'],
  journal: ['회고', 'Journal'],
} as const

export type Category = keyof typeof categories

export interface Post {
  slug: string
  title: string
  category: Category
  description?: string
}

export const posts: readonly Post[] = [
  { slug: 'VRCwithWeb', title: 'VRChat과 웹 연동', category: 'vrchat', description: 'String Loader와 Image Loader의 개념과 사용법' },
  { slug: 'GitTutorial', title: 'Git의 개념과 사용법', category: 'development', description: '브랜치, 커밋, 협업 전략 기초' },
  { slug: 'CanaRinLib', title: 'Cana Rinn 도서관 프로젝트', category: 'vrchat', description: 'VRChat 도서관 월드의 설계와 자료 구성' },
  { slug: 'VRCUdonNetwork', title: 'Udon Network', category: 'vrchat' },
  { slug: 'Lathion_pj1', title: 'Lathion 프로젝트의 시작', category: 'development' },
  { slug: 'Jupitervscode', title: 'VS Code에서 Jupyter Notebook 사용하기', category: 'development' },
  { slug: 'Making_blog', title: '블로그 만들기 일대기', category: 'development' },
  { slug: 'knutsutdy/devculture', title: '개발 문화에 대한 단상', category: 'development' },
  { slug: 'let/31/SQL/StartMYSQL', title: 'MySQL 시작하기', category: 'study' },
  { slug: 'let/31/SQL/let1', title: '데이터베이스 기초', category: 'study' },
  { slug: 'let/31/ml/let1', title: '기계학습 · 시그모이드 함수', category: 'study' },
  { slug: 'let/31/algo/let1', title: '알고리즘 기초', category: 'study' },
  { slug: 'let/31/cal/let1', title: '컴퓨터구조 · 2주차', category: 'study' },
  { slug: 'let/31/cal/let2', title: '컴퓨터구조 · 명령어 집합', category: 'study' },
  { slug: 'let/31/cal/let3', title: '컴퓨터구조 · 리틀 엔디언과 빅 엔디언', category: 'study' },
  { slug: 'let/31/control/let1', title: '제어공학 · 회로와 기계 시스템', category: 'study' },
  { slug: 'let/31/control/let2', title: '제어공학 · 상태공간 모델링', category: 'study' },
  { slug: 'let/31/control/let3', title: '제어공학 · 블록선도와 상태공간', category: 'study' },
  { slug: 'let/31/control/let4', title: '제어공학 · 표준형과 제어기', category: 'study' },
  { slug: 'let/31/control/let5', title: '제어공학 · 안정도', category: 'study' },
  { slug: 'let/31/epe/let1', title: '전력공학 · 교류 기초', category: 'study' },
  { slug: 'let/31/epe/let2', title: '전력공학 · 3상 교류전력', category: 'study' },
  { slug: 'let/31/epe/let3', title: '전력공학 · 3상 평형', category: 'study' },
  { slug: 'life_2023march', title: '2023년 3월의 회고', category: 'journal' },
]
