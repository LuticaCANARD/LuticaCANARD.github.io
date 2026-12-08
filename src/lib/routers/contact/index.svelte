<script lang="ts">
  import type { Copy } from '../../../locale'
  import { contacts } from '../../../content'

  let { t }: {
    t: Copy
  } = $props()

  function previewUrl(link: string) {
    return link.replace(/^mailto:|^https?:\/\//, '').replace(/\/$/, '')
  }
</script>

<div class="reading">
  <h1 class="page-title">{t.nav.contact}</h1>
  <p class="page-lead">{t.contact}</p>
  <ul class="contact-list">
    {#each contacts as item (item.link)}
      <li>
        <a href={item.link}>
          <span class="contact-meta">
            <strong>{item.desc}</strong>
            <span class="contact-url">{previewUrl(item.link)}</span>
          </span>
          <span class="arrow" aria-hidden="true">↗</span>
        </a>
      </li>
    {/each}
  </ul>
</div>
