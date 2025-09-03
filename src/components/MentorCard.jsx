import { motion } from 'framer-motion'

export default function MentorCard({ mentor, onConnect }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="card"
      aria-label={`Mentor ${mentor.name}`}
    >
      <div className="flex items-start gap-4">
        <div className="shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-400 grid place-items-center text-xl text-white font-semibold">
          {mentor.name.split(' ').map(w => w[0]).slice(0,2).join('')}
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold">{mentor.name}</h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">{mentor.role}</p>
          <p className="mt-2 text-sm">{mentor.bio}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {mentor.skills.map(s => (
              <span key={s} className="px-2 py-1 rounded-xl bg-neutral-100 dark:bg-neutral-800 text-xs">{s}</span>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between">
            <p className="text-sm">Availability: <span className="font-medium">{mentor.availability}</span></p>
            <button className="btn" onClick={() => onConnect(mentor)}>
              Connect
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  )
}
