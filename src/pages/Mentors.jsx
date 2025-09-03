import { useEffect, useMemo, useState } from 'react'
import MentorCard from '../components/MentorCard.jsx'

export default function Mentors() {
  const [mentors, setMentors] = useState([])
  const [query, setQuery] = useState('')
  const [skill, setSkill] = useState('All')

  useEffect(() => {
    fetch('/src/data/mentors.json')
      .then(r => r.json())
      .then(setMentors)
  }, [])

  const skills = useMemo(() => ['All', ...new Set(mentors.flatMap(m => m.skills))], [mentors])

  const filtered = mentors.filter(m =>
    (skill === 'All' || m.skills.includes(skill)) &&
    (m.name.toLowerCase().includes(query.toLowerCase()) || m.role.toLowerCase().includes(query.toLowerCase()))
  )

  const handleConnect = (mentor) => {
    alert(`Requested to connect with ${mentor.name}. (Demo only)`)
  }

  return (
    <section className="grid gap-6">
      <div className="flex flex-wrap gap-3 items-center">
        <input
          type="search"
          placeholder="Search mentors by name or role…"
          className="w-full md:w-80 rounded-2xl border border-neutral-300 dark:border-neutral-700 bg-transparent px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search mentors"
        />
        <select
          value={skill}
          onChange={(e) => setSkill(e.target.value)}
          className="rounded-2xl border border-neutral-300 dark:border-neutral-700 bg-transparent px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          aria-label="Filter by skill"
        >
          {skills.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map(m => <MentorCard key={m.id} mentor={m} onConnect={handleConnect} />)}
      </div>
      {filtered.length === 0 && (
        <p className="text-neutral-600 dark:text-neutral-300">No mentors found. Try a different search.</p>
      )}
    </section>
  )
}
