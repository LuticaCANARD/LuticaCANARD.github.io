<script lang="ts">
  import type { Copy } from '../../../locale'
  import { contacts } from '../../../content'

  let { t }: {
    t: Copy
  } = $props()
</script>

<div class="reading">
  <h1 class="page-title">{t.nav.contact}</h1>
  <p class="page-lead">{t.contact}</p>
  <ul class="contact-list">
    {#each contacts as item (item.link)}
      <li>
        <a href={item.link}>
          {item.desc === 'Email' ? item.link.slice(7) : item.desc}
          <span aria-hidden="true">↗</span>
        </a>
      </li>
    {/each}
  </ul>
</div>
