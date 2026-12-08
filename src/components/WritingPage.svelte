<script lang="ts">
  import type { Copy } from '../locale'
  import type { Language } from '../content'
  import { categories, posts, type Category } from '../content'
  import PostList from './PostList.svelte'

  let { t, language, category = $bindable() }: {
    t: Copy
    language: Language
    category: Category | ''
  } = $props()

  const categoryIds = Object.keys(categories) as Category[]
  let visiblePosts = $derived(
    category ? posts.filter((item) => item.category === category) : posts
  )
</script>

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
