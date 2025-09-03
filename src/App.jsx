import { Outlet, NavLink } from 'react-router-dom'
import { ThemeProvider, useTheme } from './contexts/ThemeContext.jsx'
import { motion } from 'framer-motion'

function Header() {
  const { theme, toggleTheme } = useTheme()
  return (
    <header className="sticky top-0 z-50 bg-white/70 dark:bg-neutral-900/70 backdrop-blur border-b border-neutral-200/70 dark:border-neutral-800/80">
      <div className="container-sd flex items-center justify-between h-16">
        <NavLink to="/" className="flex items-center gap-2" aria-label="SkillDossier Home">
          <img src="/logo.svg" alt="" className="w-8 h-8 rounded-2xl" />
          <span className="font-semibold text-lg">SkillDossier</span>
        </NavLink>
        <nav aria-label="Primary Navigation" className="flex items-center gap-1">
          <NavLink to="/mentors" className="btn-ghost rounded-2xl" >Mentors</NavLink>
          <NavLink to="/dashboard" className="btn-ghost rounded-2xl" >Dashboard</NavLink>
          <NavLink to="/auth" className="btn rounded-2xl">Login / Register</NavLink>
          <button onClick={toggleTheme} className="btn-ghost rounded-2xl" aria-pressed={theme === 'dark'} aria-label="Toggle theme">
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="mt-12 border-t border-neutral-200/70 dark:border-neutral-800/80">
      <div className="container-sd py-8 text-sm text-neutral-600 dark:text-neutral-400">
        © {new Date().getFullYear()} SkillDossier. For demo use only.
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <motion.main
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="flex-1 container-sd py-8"
        >
          <Outlet />
        </motion.main>
        <Footer />
      </div>
    </ThemeProvider>
  )
}
