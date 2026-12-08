<script lang="ts">
  import type { Copy } from '../../../locale'
  import type { Language } from '../../../content'
  import { recentProjects } from '../../../content'
  import ProjectCards from '../../../components/ProjectCards.svelte'

  let {
    t,
    language,
  }: {
    t: Copy
    language: Language
  } = $props()
</script>

<h1 class="page-title">{t.nav.projects}</h1>
<section aria-labelledby="recent-projects">
  <div class="section-heading">
    <h2 id="recent-projects">{t.featuredProjects}</h2>
  </div>
  <ProjectCards projects={recentProjects} heading="h3" {language} />
</section>
