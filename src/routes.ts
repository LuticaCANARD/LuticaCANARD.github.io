import { recentProjects, topics, type Language } from './content'

export const siteOrigin = 'https://luticacanard.github.io'
export const languages = ['ko', 'en'] as const
export const navigation = ['projects', 'about', 'contact'] as const

export const indexedPaths = [
  '/',
  '/about',
  '/projects',
  '/contact',
  ...recentProjects.map(({ slug }) => '/projects/' + slug),
]
export const publicPaths = [...indexedPaths, ...topics.map(({ id }) => '/about/' + id)]

export function pageHref(path: string, language: Language) {
  if (path === '/404.html') return path
  return (language === 'en' ? '/en' : '') + (path === '/' ? '/' : path + '/')
}

export function resolveAddress(pathname: string) {
  const language: Language = /^\/en(?:\/|$)/.test(pathname) ? 'en' : 'ko'
  const route = (language === 'en' ? pathname.slice(3) : pathname)
    .replace(/\/index\.html$/, '/')
    .replace(/\/+$/, '') || '/'
  return { path: publicPaths.includes(route) ? route : '/404.html', language }
}
