<script lang="ts">
  import { pageHref } from '../../../routes'
  import type { Copy } from '../../../locale'

  import type { Language } from '../../../content'

  let { t, language }: { t: Copy; language: Language } = $props()
</script>

<h1 class="page-title">{t.missing}</h1>
<a class="back-link" href={pageHref('/', language)}>{t.home}</a>
