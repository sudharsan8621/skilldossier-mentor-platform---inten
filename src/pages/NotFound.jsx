import { NavLink } from 'react-router-dom'
export default function NotFound() {
  return (
    <section className="text-center">
      <h2 className="text-3xl font-bold">Page not found</h2>
      <p className="mt-2 text-neutral-600 dark:text-neutral-300">Try going back to the homepage.</p>
      <NavLink to="/" className="btn mt-4">Go Home</NavLink>
    </section>
  )
}
