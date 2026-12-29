import { useEffect, useState } from 'react'

export default function useTheme() {
  const [light, setLight] = useState(() => document.documentElement.dataset.theme === 'light')
  useEffect(() => {
    const theme = light ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // The switch still works when browser storage is disabled.
    }
  }, [light])
  return [light, setLight]
}
