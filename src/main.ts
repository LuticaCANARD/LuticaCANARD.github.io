import { hydrate, mount } from 'svelte'
import App from './App.svelte'
import { pageHref, resolveAddress } from './routes'
import './app.css'

function redirectLegacyHash() {
  if (!location.hash.startsWith('#/')) return false

  const legacy = location.hash.slice(1).toLowerCase()
  const { path } = resolveAddress(legacy)
  const language = location.pathname.startsWith('/en/') || localStorage.getItem('lutica-language') === 'en' ? 'en' : 'ko'
  location.replace(pageHref(path, language) + location.search)
  return true
}

if (!redirectLegacyHash()) {
  window.addEventListener('hashchange', redirectLegacyHash)
  const target = document.querySelector<HTMLElement>('#app')!
  const props = resolveAddress(location.pathname)
  if (target.dataset.staticRoute === props.path && document.documentElement.lang === props.language) {
    hydrate(App, { target, props })
  } else {
    target.replaceChildren()
    mount(App, { target, props })
  }
}
