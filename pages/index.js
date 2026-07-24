import { useState } from 'react'

const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: '🏠' },
  { id: 'training',  label: 'Training',  icon: '🏋️' },
  { id: 'nutrition', label: 'Nutrition', icon: '🍽️' },
  { id: 'check',     label: 'Check',     icon: '✅' },
]

const PAGES = {
  dashboard: { title: 'Dashboard',  sub: 'Vue globale de ta progression' },
  training:  { title: 'Training',   sub: 'Séances, tonnage, records' },
  nutrition: { title: 'Nutrition',  sub: 'Calories, macros, déficit' },
  check:     { title: 'Check',      sub: 'Santé, biomarqueurs, bilan' },
}

export default function Home() {
  const [active, setActive] = useState('dashboard')
  const page = PAGES[active]

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="logo">Sport<span>OS</span></div>
        {NAV.map(n => (
          <a
            key={n.id}
            className={`nav-link ${active === n.id ? 'active' : ''}`}
            onClick={() => setActive(n.id)}
          >
            <span className="nav-icon">{n.icon}</span>
            {n.label}
          </a>
        ))}
      </aside>

      <main className="content">
        <div className="page-title">{page.title}</div>
        <div className="page-sub">{page.sub}</div>
        <div className="placeholder-card">
          Contenu {page.title} à venir
        </div>
      </main>
    </div>
  )
}
