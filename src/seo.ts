import { recentProjects, topics, type Language, type Translated } from './content'
import { indexedPaths, pageHref, siteOrigin } from './routes'

const pages: Record<string, { title: Translated; description: Translated }> = {
  '/': {
    title: { ko: 'Lutica CANARD | Product / Platform Engineer', en: 'Lutica CANARD | Product / Platform Engineer' },
    description: {
      ko: '제품과 플랫폼을 만드는 Lutica CANARD의 포트폴리오. 백엔드, PostgreSQL, AWS 인프라와 오픈소스 프로젝트를 소개합니다.',
      en: 'Portfolio of Lutica CANARD, a product and platform engineer working on backends, PostgreSQL, AWS infrastructure, and open-source projects.',
    },
  },
  '/about': {
    title: { ko: '소개 및 경력', en: 'About and experience' },
    description: {
      ko: 'Lutica CANARD의 경력과 기술 스택. Diimsum의 데이터 정합성, PostgreSQL 성능 개선, AWS 운영 자동화와 VRChat 플랫폼 개발 경험을 소개합니다.',
      en: 'Lutica CANARD’s engineering experience, including data integrity at Diimsum, PostgreSQL performance, AWS automation, and VRChat platform development.',
    },
  },
  '/projects': {
    title: { ko: '소프트웨어 프로젝트', en: 'Software projects' },
    description: {
      ko: 'Lutica CANARD의 공개 프로젝트를 살펴보세요. 로컬 AI용 L2S1, Unity용 TextureCocktail, Orca Discord Presence 등이 있습니다.',
      en: 'Explore Lutica CANARD’s public projects, including L2S1 for local AI, TextureCocktail for Unity, and Orca Discord Presence.',
    },
  },
  '/contact': {
    title: { ko: '연락처', en: 'Contact' },
    description: {
      ko: '프로젝트나 협업에 대해 Lutica CANARD에게 이메일로 연락하거나 GitHub 프로필을 확인하세요.',
      en: 'Contact Lutica CANARD about a project or collaboration by email, or find the GitHub profile.',
    },
  },
}

export function pageMetadata(path: string, language: Language) {
  const project = recentProjects.find(({ slug }) => path === '/projects/' + slug)
  const topic = topics.find(({ id }) => path === '/about/' + id)
  const page = pages[path]
  const name = page?.title[language] ?? project?.title ?? topic?.label
  const description = page?.description[language] ?? project?.description[language] ?? topic?.description[language]
  return {
    title: path === '/' ? name : (name ?? (language === 'ko' ? '페이지를 찾을 수 없습니다' : 'Page not found')) + ' | Lutica Lab',
    description,
    indexable: indexedPaths.includes(path),
    canonical: siteOrigin + pageHref(path, language),
  }
}

export const socialImage = siteOrigin + '/img/vrchat-cover.webp'
