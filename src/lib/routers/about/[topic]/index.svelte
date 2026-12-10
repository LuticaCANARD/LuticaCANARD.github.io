<script lang="ts">
  import { pageHref } from '../../../../routes'
  import type { Copy } from '../../../../locale'
  import type { Language } from '../../../../content'
  import type { topics } from '../../../../content'

  let {
    t,
    language,
    topic,
    base,
  }: {
    t: Copy
    language: Language
    topic: (typeof topics)[number]
    base: string
  } = $props()
</script>

<div class="reading">
  <a class="back-link" href={pageHref('/about', language)}>← {t.nav.about}</a>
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
