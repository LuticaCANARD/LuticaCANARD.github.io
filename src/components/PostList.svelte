<script lang="ts">
  import { categories, type Language, type Post } from '../content'

  let { posts, language }: { posts: readonly Post[]; language: Language } =
    $props()
</script>

<ul class="post-list">
  {#each posts as post (post.slug)}
    <li>
      <a href={'#/writing/' + post.slug}>
        <span class="label">{categories[post.category][language]}</span>
        <span lang="ko" class="post-title">
          <strong>{post.title}</strong>
          {#if post.description}<span>{post.description}</span>{/if}
        </span>
        <span class="arrow" aria-hidden="true">↗</span>
      </a>
    </li>
  {/each}
</ul>
