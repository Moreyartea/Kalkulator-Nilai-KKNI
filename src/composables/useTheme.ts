import { ref } from 'vue'

export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'kkni_theme'

function detectInitialTheme(): Theme {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === 'light' || saved === 'dark') return saved
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

const theme = ref<Theme>(detectInitialTheme())

function apply(value: Theme) {
  document.documentElement.classList.toggle('dark', value === 'dark')
}

apply(theme.value)

export function useTheme() {
  function setTheme(value: Theme) {
    theme.value = value
    localStorage.setItem(STORAGE_KEY, value)
    apply(value)
  }

  return { theme, setTheme }
}
