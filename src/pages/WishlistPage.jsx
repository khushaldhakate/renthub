import { Link } from 'react-router-dom'
import { FiHeart, FiTrash2 } from 'react-icons/fi'
import equipment from '../data/equipment'
import Button from '../components/Button'
import Badge from '../components/Badge'
import { formatCurrency } from '../utils/format'

const saved = equipment.slice(1, 5)

export default function WishlistPage() {
  return (
    <section className="space-y-10 pb-24 pt-6">
      <div className="rounded-[36px] border border-slate-200/80 bg-white p-8 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">Wishlist</p>
            <h1 className="mt-3 text-4xl font-semibold text-slate-950 dark:text-white">Saved equipment for your next booking.</h1>
          </div>
          <Badge variant="accent">{saved.length} saved</Badge>
        </div>
        <div className="mt-8 space-y-5">
          {saved.map((item) => (
            <div key={item.id} className="grid gap-4 rounded-[28px] border border-slate-200/80 bg-slate-50 p-5 shadow-sm sm:grid-cols-[280px_1fr_220px] dark:border-slate-800/80 dark:bg-slate-900">
              <div className="overflow-hidden rounded-3xl bg-white dark:bg-slate-950">
                <img src={item.images[0]} alt={item.name} className="h-40 w-full object-cover" />
              </div>
              <div className="space-y-3">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">{item.category}</p>
                <h2 className="text-xl font-semibold text-slate-950 dark:text-white">{item.name}</h2>
                <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">{item.description}</p>
                <div className="flex flex-wrap gap-2 text-sm text-slate-500 dark:text-slate-400">
                  <span>{item.rating} ★</span>
                  <span>{item.location}</span>
                </div>
              </div>
              <div className="flex flex-col items-start justify-between gap-3">
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">From</p>
                  <p className="mt-1 text-xl font-semibold text-slate-950 dark:text-white">{formatCurrency(item.pricePerDay)}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Button as={Link} to={`/details/${item.slug}`} variant="secondary" className="px-4 py-3">Book</Button>
                  <button className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
