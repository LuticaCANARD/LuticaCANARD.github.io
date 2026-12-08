import { recentProjects, type Achievement, type Translated } from './content'

interface Activity {
  name: Translated
  period: Translated
  role: Translated
  description: Translated
  url: string
  highlights?: readonly Achievement[]
  sources?: readonly { title: Translated; url: string }[]
}

export interface PortfolioProject {
  id: string
  title: Translated
  stack: readonly string[]
  repository?: string
  description: Translated
  highlights?: readonly Translated[]
}

function fromRecentProject(slug: string): PortfolioProject {
  const project = recentProjects.find((item) => item.slug === slug)
  if (!project) throw new Error(`Missing project: ${slug}`)
  return {
    id: project.slug,
    title: { ko: project.title, en: project.title },
    stack: project.stack,
    repository: project.repository,
    description: project.description,
    highlights: project.highlights,
  }
}

export const activities: readonly Activity[] = [
  {
    name: { ko: 'VCAP · Butterfly Dream Lab', en: 'VCAP · Butterfly Dream Lab' },
    period: { ko: '2023.02–현재', en: 'Feb 2023–present' },
    role: { ko: '백엔드·플랫폼 개발 기여', en: 'Backend / Platform Contributor' },
    description: { ko: 'VRChat 월드와 웹 서비스를 연결하는 프로젝트에서 일본 팀과 원격으로 협업하고 기술 소통과 조율에 참여합니다.', en: 'Collaborates remotely with a Japan-based team on infrastructure connecting VRChat worlds with web services.' },
    url: 'https://butterflydreamlab.com/',
    highlights: [
      {
        title: { ko: 'VRChat 월드 내 설문 응답 1만 건 이상 수집', en: 'Collected over 10,000 in-world survey responses' },
        detail: { ko: 'VRChat SDK의 요청 속도와 용량 제약에 맞춰 여러 응답을 정적 인덱스 하나로 묶는 인코딩 구조와 수집 파이프라인을 구현했습니다. 한 도입 사례에서는 운영진이 기존 웹 설문 대비 약 50배의 응답을 받았다고 보고했습니다.', en: 'Implemented an encoding and collection pipeline that packs multiple responses into a static index within VRChat SDK request and size limits. Organizers in one adoption case reported about 50 times as many responses as they got with a web survey.' },
      },
      {
        title: { ko: 'VRChat 영상 재생 플랫폼 개발', en: 'Building a VRChat video playback platform' },
        detail: { ko: '월드 내 영상 재생을 위한 데이터베이스와 스트리밍 서버를 담당하고, Azure 기반 계획을 AWS 기반 구조로 재설계해 개발하고 있습니다.', en: 'Works on the database and streaming server for in-world video playback and is developing an AWS-based design revised from an earlier Azure plan.' },
      },
    ],
    sources: [
      { title: { ko: '도입 사례 인터뷰', en: 'Adoption interview' }, url: 'https://vr-lifemagazine.com/vcap-vrcgakuen/' },
    ],
  },
]

export const portfolioProjects: readonly PortfolioProject[] = [
  {
    id: 'infra-lab',
    title: { ko: '자체 호스팅 인프라 랩', en: 'Self-hosted infrastructure lab' },
    stack: ['Talos Linux', 'Kubernetes', 'Terraform', 'PostgreSQL 18', 'Tailscale'],
    description: { ko: 'Talos Linux 기반 Kubernetes 클러스터를 Terraform으로 관리합니다. PostgreSQL 18과 pgvector, KubeVirt, Tailscale을 운영하며 데이터베이스, 가상 머신, 사설 네트워크 구성을 실험합니다.', en: 'Manages a Talos Linux Kubernetes cluster with Terraform and runs PostgreSQL 18 with pgvector, KubeVirt, and Tailscale to experiment with databases, virtual machines, and private networking.' },
  },
  fromRecentProject('l2s1'),
  {
    id: 'skid-point',
    title: { ko: 'skid-point · 자체 호스팅 소셜 서버', en: 'skid-point · Self-hosted social server' },
    stack: ['Rust', 'Keycloak', 'WebRTC', 'Cloudflare Tunnel'],
    description: { ko: '계정과 권한을 조직이 직접 관리할 수 있도록 Keycloak 인증을 사용하는 Rust 서버를 개발 중입니다. Fediverse 연동, WebRTC 연결 처리, 파일 전송을 다루며 외부 연결에는 Cloudflare Tunnel을 사용합니다.', en: 'Building a Rust server with Keycloak so organizations can manage their own accounts and permissions. The project covers Fediverse integration, WebRTC connection handling, and file transfer, with Cloudflare Tunnel for external access.' },
  },
  fromRecentProject('skid-pipe'),
]

export const technicalStack = [
  { label: { ko: '인프라·데이터', en: 'Infrastructure and data' }, tools: ['AWS', 'Terraform', 'Kubernetes', 'PostgreSQL', 'Redis', 'Azure'] },
  { label: { ko: '언어·프레임워크', en: 'Languages and frameworks' }, tools: ['TypeScript', 'Rust', 'Python', 'C#', 'Unity'] },
  { label: { ko: '배포·관측', en: 'Delivery and observability' }, tools: ['GitHub Actions', 'CodeDeploy', 'Datadog', 'Tailscale'] },
  { label: { ko: 'AI·개발 도구', en: 'AI and developer tools' }, tools: ['Claude Code', 'Codex', 'Antigravity', 'Orca'] },
] as const
