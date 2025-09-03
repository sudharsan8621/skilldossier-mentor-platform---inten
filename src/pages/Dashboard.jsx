import Stat from '../components/Stat.jsx'

export default function Dashboard() {
  return (
    <section className="grid gap-6">
      <h2 className="text-2xl font-bold">Your Dashboard</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Sessions Booked" value="3" />
        <Stat label="Mentors Connected" value="2" />
        <Stat label="Hours Learned" value="6.5" />
        <Stat label="Skill Streak" value="7 days" />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="card lg:col-span-2">
          <h3 className="font-semibold">Upcoming Sessions</h3>
          <ul className="mt-3 grid gap-2 text-sm">
            <li className="flex items-center justify-between p-3 rounded-2xl bg-neutral-50 dark:bg-neutral-800/80">
              <span>Frontend Review with Aarav • 6 Sep, 7:00 PM</span>
              <button className="btn">Join</button>
            </li>
            <li className="flex items-center justify-between p-3 rounded-2xl bg-neutral-50 dark:bg-neutral-800/80">
              <span>SQL Basics with Neha • 8 Sep, 6:30 PM</span>
              <button className="btn">Join</button>
            </li>
          </ul>
        </div>
        <div className="card">
          <h3 className="font-semibold">Quick Actions</h3>
          <div className="mt-3 grid gap-2">
            <button className="btn w-full">Book a Session</button>
            <button className="btn w-full">View Certificates</button>
            <button className="btn w-full">Update Skills</button>
          </div>
        </div>
      </div>
    </section>
  )
}
