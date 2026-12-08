<script lang="ts">
  import type { Copy } from '../locale'

  let { url, t }: { url: string; t: Copy } = $props()
  let articleBody: HTMLDivElement
  let status = $state('loading')

  $effect(() => {
    const controller = new AbortController()
    const target = articleBody
    const source = url
    status = 'loading'
    target.replaceChildren()

    async function load() {
      try {
        const [response, { renderMarkdown }] = await Promise.all([
          fetch(source, { signal: controller.signal }),
          import('../markdown'),
        ])
        if (
          !response.ok ||
          response.headers.get('content-type')?.includes('text/html')
        )
          throw new Error('Markdown unavailable')

        const text = await response.text()
        if (controller.signal.aborted) return
        target.replaceChildren(renderMarkdown(text))
        status = 'ready'
      } catch {
        if (!controller.signal.aborted) status = 'failed'
      }
    }

    load()
    return () => controller.abort()
  })
</script>

{#if status === 'loading'}
  <p role="status">{t.loading}</p>
{:else if status === 'failed'}
  <p role="status">{t.failed}</p>
{/if}
<div lang="ko" class="prose" bind:this={articleBody}></div>
