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
  import HomePage from './components/HomePage.svelte'
  import ProjectsPage from './components/ProjectsPage.svelte'
  import ProjectDetail from './components/ProjectDetail.svelte'
  import WritingPage from './components/WritingPage.svelte'
  import PostDetail from './components/PostDetail.svelte'
  import TopicDetail from './components/TopicDetail.svelte'
  import ContactPage from './components/ContactPage.svelte'
  import Portfolio from './components/Portfolio.svelte'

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
  <title>{title ? title + ' · Lutica Lab' : 'Lutica Lab'}</title>
</svelte:head>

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
  {:else if hasPublishedPosts && path === '/writing'}
    <WritingPage {t} {language} bind:category />
  {:else if post}
    <PostDetail {t} {language} {post} {english} url={markdownUrl('Posts', post.slug)} />
  {:else if path === '/about'}
    <Portfolio {t} {language} />
  {:else if topic}
    <TopicDetail {t} {language} {topic} {base} />
  {:else if path === '/contact'}
    <ContactPage {t} />
  {:else}
    <h1 class="page-title">{t.missing}</h1>
    <a class="back-link" href="#/">{t.home}</a>
  {/if}
</main>

<SiteFooter />
