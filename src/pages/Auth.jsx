export default function Auth() {
  return (
    <section className="max-w-md mx-auto card">
      <h2 className="text-2xl font-bold">Login or Register</h2>
      <form className="mt-4 grid gap-3" onSubmit={(e)=>{e.preventDefault(); alert('Demo only — no real auth.')}}>
        <label className="grid gap-1">
          <span className="text-sm">Email</span>
          <input type="email" required className="rounded-2xl border border-neutral-300 dark:border-neutral-700 bg-transparent px-3 py-2" />
        </label>
        <label className="grid gap-1">
          <span className="text-sm">Password</span>
          <input type="password" required className="rounded-2xl border border-neutral-300 dark:border-neutral-700 bg-transparent px-3 py-2" />
        </label>
        <button className="btn">Continue</button>
        <p className="text-xs text-neutral-500">This is a frontend-only demo with no backend.</p>
      </form>
    </section>
  )
}
