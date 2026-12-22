import { useEffect, useState } from 'react'
import './ThemeToggle.css'

const STORAGE_KEY = 'git-merge-lab-theme'

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light'
  return window.localStorage.getItem(STORAGE_KEY) === 'dark' ? 'dark' : 'light'
}

function ThemeToggle() {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem(STORAGE_KEY, theme)
  }, [theme])

  const handleToggle = () => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'))
  }

  return (
    <section className="card theme-card">
      <h2>Theme Toggle</h2>
      <p className="theme-status">Current theme: {theme}</p>
      <button type="button" className="theme-button" onClick={handleToggle}>
        Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
      </button>
    </section>
  )
}

export default ThemeToggle
