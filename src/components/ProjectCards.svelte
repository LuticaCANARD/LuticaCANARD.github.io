<script lang="ts">
  import { pageHref } from '../routes'
  import type { Language, Project } from '../content'

  let {
    projects,
    language,
    heading = 'h2',
  }: {
    projects: readonly Project[]
    language: Language
    heading?: 'h2' | 'h3'
  } = $props()
</script>

<div class="project-grid">
  {#each projects as project (project.slug)}
    <article class="project-card">
      <a href={pageHref('/projects/' + project.slug, language)}>
        <div class="card-top">
          <span class="label">{project.type[language]}</span>
          <span aria-hidden="true" class="arrow">↗</span>
        </div>
        <svelte:element this={heading} class="project-title">
          {project.title}
        </svelte:element>
        <p>{project.description[language]}</p>
        <ul class="stack">
          {#each project.stack as item (item)}
            <li>{item}</li>
          {/each}
        </ul>
      </a>
    </article>
  {/each}
</div>
