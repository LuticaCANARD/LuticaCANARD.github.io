<script lang="ts">
  import { contacts, type Language } from '../../content'
  import { pageHref } from '../../routes'

  let { language }: { language: Language } = $props()
</script>

<footer class="site-footer">
  <div class="shell footer-inner">
    <div class="footer-brand">
      <a class="brand" href={pageHref('/', language)}>Lutica Lab</a>
      <span class="footer-meta">Product / Platform Engineer</span>
    </div>
    <div class="footer-links">
      <a href={contacts[0].link}>Email <span aria-hidden="true">↗</span></a>
      <a href="https://github.com/LuticaCANARD">
        GitHub <span aria-hidden="true">↗</span>
      </a>
    </div>
  </div>
</footer>
