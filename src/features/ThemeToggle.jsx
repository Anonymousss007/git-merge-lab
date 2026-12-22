import { useEffect, useState } from 'react'
import './ThemeToggle.css'

function ThemeToggle() {
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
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
