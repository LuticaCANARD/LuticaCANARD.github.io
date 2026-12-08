<script lang="ts">
  import type { Copy } from '../locale'
  import type { Language } from '../content'
  import { categories, type Post } from '../content'
  import Markdown from './Markdown.svelte'

  let { t, language, post, english, url }: {
    t: Copy
    language: Language
    post: Post
    english: boolean
    url: string
  } = $props()
</script>

<article class="reading">
  <a class="back-link" href="#/writing">← {t.nav.writing}</a>
  <div lang="ko">
    <p class="label detail-label" lang={english ? 'en' : 'ko'}>
      {categories[post.category][language]}
    </p>
    <h1 class="page-title">{post.title}</h1>
  </div>
  {#key post.slug}
    <Markdown url={url} {t} />
  {/key}
  <div class="source-links">
    <a href={url}>{t.original} ↗</a>
  </div>
</article>
