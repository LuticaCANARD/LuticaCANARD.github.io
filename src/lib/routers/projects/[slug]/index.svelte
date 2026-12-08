<script lang="ts">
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
