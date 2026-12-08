<script lang="ts">
  import type { Copy } from '../../../locale'
  import type { Language } from '../../../content'
  import { posts, recentProjects } from '../../../content'
  import PostList from '../../../components/PostList.svelte'
  import ProjectCards from '../../../components/ProjectCards.svelte'

  let {
    t,
    language,
    base,
    hasPublishedPosts,
  }: {
    t: Copy
    language: Language
    base: string
    hasPublishedPosts: boolean
  } = $props()
</script>

<section class="hero">
  <div class="hero-copy">
    <p class="byline">{t.byline}</p>
    <h1>{t.greeting}</h1>
    <p class="intro">{t.intro}</p>
    <div class="hero-actions">
      <a class="button primary" href="#/projects">
        {t.nav.projects} <span aria-hidden="true">↗</span>
      </a>
      <a class="button secondary" href="#/about">
        {t.nav.about} <span aria-hidden="true">↗</span>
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
  <ProjectCards projects={recentProjects.slice(0, 3)} heading="h3" {language} />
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
