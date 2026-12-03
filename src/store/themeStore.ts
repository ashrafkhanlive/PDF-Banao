import { create } from 'zustand'

interface ThemeStore { isDark: boolean; toggle: () => void }

const THEME_STORAGE_KEY = 'pdfbanao-theme'
const LEGACY_THEME_STORAGE_KEY = 'pdfkholo-theme'

const apply = (dark: boolean) => {
  document.documentElement.classList.toggle('dark', dark)
  localStorage.setItem(THEME_STORAGE_KEY, dark ? 'dark' : 'light')
}

const getInitial = () => {
  const saved = localStorage.getItem(THEME_STORAGE_KEY) ?? localStorage.getItem(LEGACY_THEME_STORAGE_KEY)
  if (saved) return saved === 'dark'
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

export const useTheme = create<ThemeStore>((set) => {
  const isDark = getInitial()
  apply(isDark)
  return {
    isDark,
    toggle: () => set(s => { const n = !s.isDark; apply(n); return { isDark: n } }),
  }
})
