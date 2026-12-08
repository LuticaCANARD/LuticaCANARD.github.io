<script lang="ts">
  import type { Copy } from '../../../locale'

  let { t }: { t: Copy } = $props()
</script>

<h1 class="page-title">{t.missing}</h1>
<a class="back-link" href="#/">{t.home}</a>
