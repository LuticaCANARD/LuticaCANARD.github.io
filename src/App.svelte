<script lang="ts">
  import { onMount, tick } from 'svelte'
  import {
    posts,
    recentProjects,
    topics,
    type Category,
    type Language,
  } from './content'
  import { copy } from './locale'
  import SiteHeader from './components/layout/SiteHeader.svelte'
  import SiteFooter from './components/layout/SiteFooter.svelte'
  import PixelField from './components/PixelField.svelte'
  import NotFound from './lib/routers/error/index.svelte'
  import HomePage from './lib/routers/home/index.svelte'
  import ProjectsPage from './lib/routers/projects/index.svelte'
  import ProjectDetail from './lib/routers/projects/[slug]/index.svelte'
  import TopicDetail from './lib/routers/about/[topic]/index.svelte'
  import ContactPage from './lib/routers/contact/index.svelte'
  import Portfolio from './lib/routers/about/index.svelte'

  const base = import.meta.env.BASE_URL
  const hasPublishedPosts = posts.length > 0
  const nav = hasPublishedPosts
    ? (['projects', 'writing', 'about', 'contact'] as const)
    : (['projects', 'about', 'contact'] as const)
  const markdownUrl = (folder: string, file: string) =>
    base +
    folder +
    '/' +
    file.split('/').map(encodeURIComponent).join('/') +
    '.md'

  function readRoute() {
    try {
      return decodeURIComponent(location.hash.slice(1))
        .replace(/\/+$/, '')
        .toLowerCase()
    } catch {
      return '/missing'
    }
  }

  let path = $state(readRoute())
  let english = $state(localStorage.getItem('lutica-language') === 'en')
  let theme = $state(localStorage.getItem('lutica-theme'))
  let systemDark = $state(matchMedia('(prefers-color-scheme: dark)').matches)
  let dark = $derived(theme ? theme === 'dark' : systemDark)
  let language: Language = $derived(english ? 'en' : 'ko')
  let t = $derived(copy[language])
  let category = $state<Category | ''>('')
  let main: HTMLElement
  let section = $derived(nav.find((item) => path.split('/')[1] === item))
  let topic = $derived(topics.find((item) => path === '/about/' + item.id))
  let project = $derived(
    recentProjects.find((item) => path === '/projects/' + item.slug)
  )
  let post = $derived(
    posts.find((item) => path === '/writing/' + item.slug.toLowerCase())
  )
  let title = $derived(
    post?.title ??
      project?.title ??
      topic?.label ??
      (section ? t.nav[section] : '')
  )

  onMount(() => {
    const preference = matchMedia('(prefers-color-scheme: dark)')
    const update = (event: MediaQueryListEvent) => {
      systemDark = event.matches
    }
    systemDark = preference.matches
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  })

  $effect(() => {
    document.documentElement.lang = english ? 'en' : 'ko'
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  })

  async function navigate() {
    const next = readRoute()
    if (next === path) return
    path = next
    await tick()
    window.scrollTo(0, 0)
    main.focus({ preventScroll: true })
  }

  function toggleLanguage() {
    english = !english
    localStorage.setItem('lutica-language', english ? 'en' : 'ko')
  }

  function toggleTheme() {
    theme = dark ? 'light' : 'dark'
    localStorage.setItem('lutica-theme', theme)
  }
</script>

<svelte:window onhashchange={navigate} />
<svelte:head>
  <title>{title ? title + ' / Lutica Lab' : 'Lutica Lab'}</title>
</svelte:head>

<PixelField {dark} />

<a
  class="skip-link"
  href="#main"
  onclick={(event) => {
    event.preventDefault()
    main.focus()
  }}
>
  {t.skip}
</a>

<SiteHeader {t} {base} {nav} {section} {path} {english} {dark} {toggleLanguage} {toggleTheme} />

<main id="main" class="shell" tabindex="-1" bind:this={main}>
  {#if !path}
    <HomePage {t} {language} {base} {hasPublishedPosts} />
  {:else if path === '/projects'}
    <ProjectsPage {t} {language} />
  {:else if project}
    <ProjectDetail {t} {language} {project} />
  {:else if path === '/about'}
    <Portfolio {t} {language} />
  {:else if topic}
    <TopicDetail {t} {language} {topic} {base} />
  {:else if path === '/contact'}
    <ContactPage {t} />
  {:else}
    <NotFound {t} />
  {/if}
</main>

<SiteFooter />
