<script lang="ts">
  import { pageHref } from '../../../../routes'
  import type { Copy } from '../../../../locale'
  import type { Language } from '../../../../content'
  import type { recentProjects } from '../../../../content'

  let {
    t,
    language,
    project,
  }: {
    t: Copy
    language: Language
    project: (typeof recentProjects)[number]
  } = $props()
</script>

<div class="reading">
  <a class="back-link" href={pageHref('/projects', language)}>← {t.nav.projects}</a>
  <article class="detail-card">
    <p class="label detail-label">{project.type[language]}</p>
    <h1 class="page-title">{project.title}</h1>
    <p class="page-lead">{project.description[language]}</p>
    <ul class="stack">
      {#each project.stack as item (item)}<li>{item}</li>{/each}
    </ul>
    {#if project.highlights.length > 0}
      <ul class="experience-projects detail-highlights">
        {#each project.highlights as highlight (highlight.ko)}
          <li>{highlight[language]}</li>
        {/each}
      </ul>
    {/if}
    <div class="source-links">
      <a class="button primary" href={project.repository}>
        {t.repository} <span class="btn-arrow" aria-hidden="true">↗</span>
      </a>
    </div>
  </article>
</div>
