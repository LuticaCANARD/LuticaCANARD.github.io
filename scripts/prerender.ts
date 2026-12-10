import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { render } from 'svelte/server'
import App from '../src/App.svelte'
import { indexedPaths, languages, pageHref, publicPaths, siteOrigin } from '../src/routes'

const output = 'dist'
const template = await readFile(join(output, 'index.html'), 'utf8')

for (const language of languages) {
  const paths = language === 'ko' ? [...publicPaths, '/404.html'] : publicPaths
  for (const path of paths) {
    const href = pageHref(path, language)
    const file = join(output, href.slice(1), path === '/404.html' ? '' : 'index.html')
    const { head, body } = await render(App, { props: { path, language } })
    const profileData = path === '/about'
      ? '<script type="application/ld+json">' + JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        url: siteOrigin + href,
        inLanguage: language,
        mainEntity: {
          '@type': 'Person',
          '@id': siteOrigin + '/about/#person',
          name: 'Lutica CANARD',
          jobTitle: 'Product / Platform Engineer',
          sameAs: ['https://github.com/LuticaCANARD'],
        },
      }).replaceAll('<', '\\u003c') + '</script>'
      : ''
    await mkdir(dirname(file), { recursive: true })
    const html = template
      .replace('<html lang="ko">', '<html lang="' + language + '">')
      .replace('<!--page-head-->', () => head + profileData)
      .replace('<div id="app"></div>', () => `<div id="app" data-static-route="${path}">${body}</div>`)
    await writeFile(file, html)
  }
}

const urls = indexedPaths.flatMap((path) => languages.map((language) =>
  `  <url><loc>${siteOrigin}${pageHref(path, language)}</loc></url>`,
))
await writeFile(join(output, 'sitemap.xml'), [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls,
  '</urlset>',
  '',
].join('\n'))
await writeFile(join(output, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteOrigin}/sitemap.xml\n`)
