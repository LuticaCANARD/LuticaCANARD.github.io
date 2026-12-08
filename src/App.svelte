<script lang="ts">
  import { onMount, tick } from 'svelte'
  import {
    categories,
    contacts,
    posts,
    recentProjects,
    topics,
    type Category,
    type Language,
  } from './content'
  import { copy } from './locale'
  import PostList from './components/PostList.svelte'
  import ProjectCards from './components/ProjectCards.svelte'
  import Markdown from './components/Markdown.svelte'
  import Portfolio from './components/Portfolio.svelte'

  const base = import.meta.env.BASE_URL
  const hasPublishedPosts = posts.length > 0
  const nav = hasPublishedPosts
    ? (['projects', 'writing', 'about', 'contact'] as const)
    : (['projects', 'about', 'contact'] as const)
  const categoryIds = Object.keys(categories) as Category[]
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
  let language: Language = $derived(english ? 1 : 0)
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
  let visiblePosts = $derived(
    category ? posts.filter((item) => item.category === category) : posts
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

<header class="site-header">
  <div class="shell header-inner">
    <a class="brand" href="#/" aria-label="Lutica Lab">
      <img src={base + 'img/brand.webp'} width="36" height="36" alt="" />
      Lutica Lab
    </a>
    <nav aria-label={t.navigation}>
      {#each nav as item (item)}
        <a
          href={'#/' + item}
          aria-current={section === item
            ? path === '/' + item
              ? 'page'
              : 'location'
            : undefined}
        >
          {t.nav[item]}
        </a>
      {/each}
    </nav>
    <div class="settings">
      <button
        type="button"
        onclick={toggleLanguage}
        lang={english ? 'ko' : 'en'}
        aria-label={english ? '한국어로 보기' : 'Read in English'}
      >
        {english ? '한국어' : 'EN'}
      </button>
      <button
        type="button"
        onclick={toggleTheme}
        class="theme-toggle"
        aria-label={dark ? t.themeLight : t.themeDark}
        title={dark ? t.themeLight : t.themeDark}
      >
        <span aria-hidden="true">{dark ? '☀' : '☾'}</span>
      </button>
    </div>
  </div>
</header>

<main id="main" class="shell" tabindex="-1" bind:this={main}>
  {#if !path}
    <section class="hero">
      <div class="hero-copy">
        <p class="byline">{t.byline}</p>
        <h1>{t.greeting}</h1>
        <p class="intro">{t.intro}</p>
        <div class="hero-actions">
          <a class="button primary" href="#/projects">
            {t.nav.projects} <span aria-hidden="true">↗</span>
          </a>
          {#if hasPublishedPosts}
            <a class="button secondary" href="#/writing">
              {t.nav.writing} <span aria-hidden="true">↗</span>
            </a>
          {/if}
        </div>
      </div>
      <figure class="cover">
        <img
          src={base + 'img/vrchat-cover.webp'}
          width="1280"
          height="720"
          alt={t.cover}
          fetchpriority="high"
        />
        <figcaption>VRChat</figcaption>
      </figure>
    </section>

    <section class="home-section" aria-labelledby="featured-projects">
      <div class="section-heading">
        <h2 id="featured-projects">{t.featuredProjects}</h2>
        <a href="#/projects">
          {t.allProjects} <span aria-hidden="true">↗</span>
        </a>
      </div>
      <ProjectCards
        projects={recentProjects.slice(0, 3)}
        heading="h3"
        {language}
      />
    </section>

    {#if hasPublishedPosts}
      <section class="home-section" aria-labelledby="featured-posts">
        <div class="section-heading">
          <h2 id="featured-posts">{t.featuredPosts}</h2>
          <a href="#/writing">
            {t.allPosts} <span aria-hidden="true">↗</span>
          </a>
        </div>
        <PostList posts={posts.slice(0, 3)} {language} />
      </section>
    {/if}
  {:else if path === '/projects'}
    <h1 class="page-title">{t.nav.projects}</h1>
    <section aria-labelledby="recent-projects">
      <div class="section-heading">
        <h2 id="recent-projects">{t.featuredProjects}</h2>
      </div>
      <ProjectCards projects={recentProjects} heading="h3" {language} />
    </section>
  {:else if project}
    <div class="reading">
      <a class="back-link" href="#/projects">← {t.nav.projects}</a>
      <h1 class="page-title">{project.title}</h1>
      <p class="page-lead">{project.description[language]}</p>
      <ul class="stack">
        {#each project.stack as item (item)}<li>{item}</li>{/each}
      </ul>
      <div class="source-links">
        <a href={project.repository}>
          {t.repository} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  {:else if hasPublishedPosts && path === '/writing'}
    <h1 class="page-title">{t.nav.writing}</h1>
    <div class="filters" aria-label={t.nav.writing} role="group">
      <button
        type="button"
        aria-pressed={category === ''}
        onclick={() => {
          category = ''
        }}
      >
        {t.all}
      </button>
      {#each categoryIds as id (id)}
        <button
          type="button"
          aria-pressed={category === id}
          onclick={() => {
            category = id
          }}
        >
          {categories[id][language]}
        </button>
      {/each}
    </div>
    <PostList posts={visiblePosts} {language} />
  {:else if post}
    <article class="reading">
      <a class="back-link" href="#/writing">← {t.nav.writing}</a>
      <div lang="ko">
        <p class="label detail-label" lang={english ? 'en' : 'ko'}>
          {categories[post.category][language]}
        </p>
        <h1 class="page-title">{post.title}</h1>
      </div>
      {#key post.slug}
        <Markdown url={markdownUrl('Posts', post.slug)} {t} />
      {/key}
      <div class="source-links">
        <a href={markdownUrl('Posts', post.slug)}>{t.original} ↗</a>
      </div>
    </article>
  {:else if path === '/about'}
    <Portfolio {t} {language} />
  {:else if topic}
    <div class="reading">
      <a class="back-link" href="#/about">← {t.nav.about}</a>
      <h1 class="page-title">{topic.label}</h1>
      <p class="page-lead">{topic.description[language]}</p>
      {#if topic.id === 'metabus'}
        <img
          class="topic-image"
          src={base + 'img/vrchat-cover.webp'}
          alt={t.cover}
          width="1280"
          height="720"
        />
      {/if}
    </div>
  {:else if path === '/contact'}
    <div class="reading">
      <h1 class="page-title">{t.nav.contact}</h1>
      <p class="page-lead">{t.contact}</p>
      <ul class="contact-list">
        {#each contacts as item (item.link)}
          <li>
            <a href={item.link}>
              {item.desc === 'Email' ? item.link.slice(7) : item.desc}
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        {/each}
      </ul>
    </div>
  {:else}
    <h1 class="page-title">{t.missing}</h1>
    <a class="back-link" href="#/">{t.home}</a>
  {/if}
</main>

<footer class="site-footer">
  <div class="shell footer-inner">
    <a class="brand" href="#/">Lutica Lab</a>
    <div>
      <a href={contacts[0].link}>Email <span aria-hidden="true">↗</span></a>
      <a href="https://github.com/LuticaCANARD">
        GitHub <span aria-hidden="true">↗</span>
      </a>
    </div>
  </div>
</footer>
