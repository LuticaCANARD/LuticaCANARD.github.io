<script lang="ts">
  import type { Copy } from '../../locale'

  let { t, base, nav, section, path, english, dark, toggleLanguage, toggleTheme }: {
    t: Copy
    base: string
    nav: readonly (keyof Copy['nav'])[]
    section: keyof Copy['nav'] | undefined
    path: string
    english: boolean
    dark: boolean
    toggleLanguage: () => void
    toggleTheme: () => void
  } = $props()
</script>

<header class="site-header">
  <div class="shell header-inner">
    <a class="brand" href="#/" aria-label="Lutica Lab">
      <img src={base + 'img/brand.webp'} width="36" height="36" alt="" />
      Lutica Lab
    </a>
    <nav aria-label={t.navigation}>
      {#each nav as item (item)}
        <a
          href={'#/' + item}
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
      <button
        type="button"
        onclick={toggleLanguage}
        lang={english ? 'ko' : 'en'}
        aria-label={english ? '한국어로 보기' : 'Read in English'}
      >
        {english ? '한국어' : 'EN'}
      </button>
      <button
        type="button"
        onclick={toggleTheme}
        class="theme-toggle"
        aria-label={dark ? t.themeLight : t.themeDark}
        title={dark ? t.themeLight : t.themeDark}
      >
        <span aria-hidden="true">{dark ? '☀' : '☾'}</span>
      </button>
    </div>
  </div>
</header>
