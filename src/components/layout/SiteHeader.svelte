<script lang="ts">
  import { pageHref } from '../../routes'
  import type { Language } from '../../content'
  import type { Copy } from '../../locale'

  let { t, base, nav, section, path, language, dark, toggleTheme }: {
    t: Copy
    base: string
    nav: readonly (keyof Copy['nav'])[]
    section: keyof Copy['nav'] | undefined
    path: string
    language: Language
    dark: boolean
    toggleTheme: () => void
  } = $props()
</script>

<header class="site-header">
  <div class="shell header-inner">
    <a class="brand" href={pageHref('/', language)} aria-label="Lutica Lab">
      <img src={base + 'img/brand.webp'} width="34" height="34" alt="" />
      <span>Lutica Lab</span>
    </a>
    <nav aria-label={t.navigation}>
      {#each nav as item (item)}
        <a
          href={pageHref('/' + item, language)}
          aria-current={section === item
            ? path === '/' + item
              ? 'page'
              : 'location'
            : undefined}
        >
          {t.nav[item]}
        </a>
      {/each}
    </nav>
    <div class="settings">
      <a
        class="lang-toggle"
        href={pageHref(path === '/404.html' ? '/' : path, language === 'en' ? 'ko' : 'en')}
        lang={language === 'en' ? 'ko' : 'en'}
        aria-label={language === 'en' ? '한국어로 보기' : 'Read in English'}
      >
        {language === 'en' ? '한국어' : 'EN'}
      </a>
      <button
        type="button"
        onclick={toggleTheme}
        class="theme-toggle"
        aria-label={dark ? t.themeLight : t.themeDark}
        title={dark ? t.themeLight : t.themeDark}
      >
        {#if dark}
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
        {:else}
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
          </svg>
        {/if}
      </button>
    </div>
  </div>
</header>
