import { NavLink } from 'react-router-dom'
import { useTheme } from '../contexts/ThemeContext'
import Button from './Button'

const links = [
  { to: '/', label: 'Início' },
  { to: '/catalogo', label: 'Catálogo' },
  { to: '/sobre', label: 'Sobre' },
]

export default function Header() {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="border-b border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <NavLink to="/" className="text-2xl font-black text-slate-900 dark:text-white">⚡ PokéMundo</NavLink>
        <nav className="flex items-center gap-2 sm:gap-5" aria-label="Navegação principal">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'} className={({ isActive }) =>
              `text-sm font-semibold transition hover:text-yellow-500 ${isActive ? 'text-yellow-600 dark:text-yellow-400' : 'text-slate-600 dark:text-slate-300'}`
            }>{link.label}</NavLink>
          ))}
          <Button variant="secondary" onClick={toggleTheme} className="px-3 py-2 text-sm">
            {theme === 'light' ? '🌙' : '☀️'} <span className="hidden sm:inline">{theme === 'light' ? 'Escuro' : 'Claro'}</span>
          </Button>
        </nav>
      </div>
    </header>
  )
}