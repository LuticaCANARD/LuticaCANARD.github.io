<script lang="ts">
  import { onMount } from 'svelte'
  import { recentProjects, topics, type Language } from './content'
  import { languages, navigation, pageHref, siteOrigin } from './routes'
  import { pageMetadata, socialImage } from './seo'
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

  let { path, language }: { path: string; language: Language } = $props()

  const base = import.meta.env.BASE_URL
  let theme = $state<string | null>(null)
  let systemDark = $state(false)
  let dark = $derived(theme ? theme === 'dark' : systemDark)
  let t = $derived(copy[language])
  let main: HTMLElement
  let section = $derived(navigation.find((item) => path.split('/')[1] === item))
  let topic = $derived(topics.find((item) => path === '/about/' + item.id))
  let project = $derived(recentProjects.find((item) => path === '/projects/' + item.slug))
  let meta = $derived(pageMetadata(path, language))

  onMount(() => {
    const preference = matchMedia('(prefers-color-scheme: dark)')
    const update = (event: MediaQueryListEvent) => {
      systemDark = event.matches
    }
    theme = localStorage.getItem('lutica-theme')
    systemDark = preference.matches
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  })

  $effect(() => {
    document.documentElement.lang = language
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  })

  function toggleTheme() {
    theme = dark ? 'light' : 'dark'
    localStorage.setItem('lutica-theme', theme)
  }
</script>

<svelte:head>
  <title>{meta.title}</title>
  {#if meta.indexable}
    <meta name="description" content={meta.description} />
    <link rel="canonical" href={meta.canonical} />
    {#each languages as alternate (alternate)}
      <link rel="alternate" hreflang={alternate} href={siteOrigin + pageHref(path, alternate)} />
    {/each}
    <link rel="alternate" hreflang="x-default" href={siteOrigin + pageHref(path, 'ko')} />
    <meta property="og:type" content={path === '/about' ? 'profile' : 'website'} />
    <meta property="og:site_name" content="Lutica Lab" />
    <meta property="og:title" content={meta.title} />
    <meta property="og:description" content={meta.description} />
    <meta property="og:url" content={meta.canonical} />
    <meta property="og:image" content={socialImage} />
    <meta property="og:image:width" content="1280" />
    <meta property="og:image:height" content="720" />
    <meta property="og:image:alt" content={t.cover} />
    <meta property="og:locale" content={language === 'ko' ? 'ko_KR' : 'en_US'} />
    <meta name="twitter:card" content="summary_large_image" />
  {:else}
    <meta name="robots" content="noindex" />
  {/if}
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

<SiteHeader {t} {base} nav={navigation} {section} {path} {language} {dark} {toggleTheme} />

<main id="main" class="shell" tabindex="-1" bind:this={main}>
  {#if path === '/'}
    <HomePage {t} {language} {base} />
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
    <NotFound {t} {language} />
  {/if}
</main>

<SiteFooter {language} />
