import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Home() {
  return (
    <section className="grid gap-8 lg:grid-cols-2 items-center">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
          Grow faster with <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-cyan-500">mentorship</span> that cares.
        </h1>
        <p className="mt-4 text-neutral-600 dark:text-neutral-300">
          SkillDossier connects learners with mentors for guidance, skills, and future readiness. Explore mentors,
          book sessions, and track your journey — all in one place.
        </p>
        <div className="mt-6 flex gap-3">
          <NavLink to="/mentors" className="btn">Find a Mentor</NavLink>
          <NavLink to="/dashboard" className="btn-ghost rounded-2xl">Open Dashboard</NavLink>
        </div>
        <ul className="mt-8 grid gap-3 text-sm">
          <li>• Minimal, responsive UI</li>
          <li>• Smooth animations with Framer Motion</li>
          <li>• Accessible components & keyboard-friendly nav</li>
          <li>• Light/Dark theme built-in</li>
        </ul>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} aria-hidden="true">
        <div className="card h-full">
          <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-indigo-100 to-cyan-100 dark:from-indigo-900/30 dark:to-cyan-900/30 grid place-items-center">
            <div className="text-center p-6">
              <p className="text-6xl">🎯</p>
              <p className="mt-3 text-lg">Mentor–Mentee Dashboard</p>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">Preview of the app’s core experience</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
