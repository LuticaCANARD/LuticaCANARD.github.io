import DOMPurify from 'dompurify'
import katex from 'katex'
import { Marked } from 'marked'

const legacyMetadata = /^[^\n]*\r?\n\*\^\*MET\*\^\*\s*/
const mathPattern = /^\$\$([\s\S]+?)\$\$/

export function renderMarkdown(markdown: string) {
  const formulas: string[] = []
  const marked = new Marked({
    extensions: [{
      name: 'formula',
      level: 'inline',
      start: (text) => text.indexOf('$$'),
      tokenizer(text) {
        const match = mathPattern.exec(text)
        if (match) return { type: 'formula', raw: match[0], expression: match[1] }
      },
      renderer({ expression }) {
        if (typeof expression !== 'string') return ''
        const index = formulas.push(expression.trim()) - 1
        return '<span data-formula="' + index + '"></span>'
      },
    }],
    renderer: {
      heading({ depth, tokens }) {
        const level = Math.min(depth + 1, 6)
        return '<h' + level + '>' + this.parser.parseInline(tokens) + '</h' + level + '>\n'
      },
    },
  })

  const source = markdown.replace(legacyMetadata, '').replace(
    /<div style="display:inline-block">\s*(\$\$[\s\S]*?\$\$)\s*<\/div>/g,
    '\n$1\n',
  )
  const fragment = DOMPurify.sanitize(marked.parse(source, { async: false }), {
    USE_PROFILES: { html: true },
    ADD_TAGS: ['iframe'],
    FORBID_ATTR: ['style', 'srcdoc', 'allow'],
    RETURN_DOM_FRAGMENT: true,
  })
  if (!fragment) throw new Error('Markdown sanitization failed')

  for (const frame of fragment.querySelectorAll('iframe')) {
    const src = frame.getAttribute('src') ?? ''
    const match = /^https:\/\/www\.youtube\.com\/embed\/([\w-]{11})(?:\?[^#]*)?$/.exec(src)
    if (!match) {
      frame.remove()
      continue
    }

    const video = new URL(src)
    const start = video.searchParams.get('t')
    const watch = new URL('https://www.youtube.com/watch')
    watch.searchParams.set('v', match[1])
    if (start) watch.searchParams.set('t', start)
    const link = document.createElement('a')
    link.href = watch.href
    link.textContent = frame.title || 'YouTube'
    frame.replaceWith(link)
  }
  for (const element of fragment.querySelectorAll<HTMLElement>('[data-formula]')) {
    const expression = formulas[Number(element.dataset.formula)]
    if (expression) katex.render(expression, element, {
      displayMode: true,
      throwOnError: false,
      errorColor: 'var(--ink)',
      strict: 'ignore',
      maxExpand: 100,
    })
  }
  return fragment
}
