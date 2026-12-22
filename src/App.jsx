import Header from './components/Header.jsx'
import Counter from './components/Counter.jsx'
import './App.css'

const featureModules = import.meta.glob('./features/*.jsx', { eager: true })
const features = Object.entries(featureModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, mod]) => ({
    name: path.replace('./features/', '').replace('.jsx', ''),
    Component: mod.default,
  }))

function App() {
  return (
    <div className="app-shell">
      <Header />
      <main className="widget-grid">
        <Counter />
        {features.map(({ name, Component }) => (
          <Component key={name} />
        ))}
      </main>
    </div>
  )
}

export default App
