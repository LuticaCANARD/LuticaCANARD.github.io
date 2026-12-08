<script lang="ts">
  import type { Copy } from '../../../locale'
  import type { Language } from '../../../content'
  import { experience, posts, recentProjects } from '../../../content'
  import { technicalStack } from '../../../portfolio'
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
    <p class="byline">
      <span class="byline-dot" aria-hidden="true"></span>
      {t.byline}
    </p>
    <h1>{t.greeting}</h1>
    <p class="intro">{t.intro}</p>
    <div class="hero-actions">
      <a class="button primary" href="#/about">
        {t.nav.about} <span class="btn-arrow" aria-hidden="true">↗</span>
      </a>
      <a class="button secondary" href="#/projects">
        {t.nav.projects} <span class="btn-arrow" aria-hidden="true">↗</span>
      </a>
      {#if hasPublishedPosts}
        <a class="button secondary" href="#/writing">
          {t.nav.writing} <span class="btn-arrow" aria-hidden="true">↗</span>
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

<section class="home-section" aria-labelledby="home-overview">
  <div class="section-heading">
    <h2 id="home-overview">{t.experience}</h2>
    <a href="#/about">
      {t.viewPortfolio} <span aria-hidden="true">↗</span>
    </a>
  </div>
  <div class="overview-bento">
    <div class="bento-card overview-career">
      <ul class="mini-timeline">
        {#each experience as entry (entry.organization)}
          <li>
            <div class="mini-timeline-top">
              <strong>{entry.organization}</strong>
              <span class="meta-pill">{entry.period[language]}</span>
            </div>
            <p>{entry.role[language]}</p>
          </li>
        {/each}
      </ul>
    </div>
    <div class="bento-card overview-stack">
      <h3 class="bento-eyebrow">{t.technicalStack}</h3>
      <div class="stack-groups">
        {#each technicalStack as group (group.label.ko)}
          <div class="stack-group">
            <span class="stack-group-label">{group.label[language]}</span>
            <ul class="stack">
              {#each group.tools as tool (tool)}
                <li>{tool}</li>
              {/each}
            </ul>
          </div>
        {/each}
      </div>
    </div>
  </div>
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
