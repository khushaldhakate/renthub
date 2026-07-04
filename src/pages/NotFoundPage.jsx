import { Link } from 'react-router-dom'
import Button from '../components/Button'

export default function NotFoundPage() {
  return (
    <section className="grid min-h-[calc(100vh-96px)] place-items-center p-6 text-center">
      <div className="max-w-xl rounded-[36px] border border-slate-200/80 bg-white p-12 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
        <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">Page not found</p>
        <h1 className="mt-4 text-6xl font-semibold text-slate-950 dark:text-white">404</h1>
        <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-300">We couldn’t find the page you were looking for. Try going back to the homepage or explore our gear listings.</p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Button as={Link} to="/" variant="primary">Go home</Button>
          <Button as={Link} to="/listings" variant="secondary">View listings</Button>
        </div>
      </div>
    </section>
  )
}
