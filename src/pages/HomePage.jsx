import { Link } from 'react-router-dom'
import { FiArrowRight, FiSearch } from 'react-icons/fi'
import Button from '../components/Button'
import StatsCard from '../components/StatsCard'
import equipment from '../data/equipment'

const stats = [
  { title: 'Active listings', value: '548', label: 'Premium gear available', icon: <FiSearch size={20} /> },
  { title: 'Trusted owners', value: '10K+', label: 'Verified rental partners', icon: <FiArrowRight size={20} /> },
  { title: 'Top rated', value: '98%', label: 'Average customer satisfaction', icon: <FiSearch size={20} /> },
]

const featured = equipment.slice(0, 3)

export default function HomePage() {
  return (
    <section className="space-y-16 pb-24 pt-6">
      <div className="rounded-[36px] border border-slate-200/80 bg-white p-10 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.32em] text-brand-600">RentHub</p>
            <h1 className="max-w-xl text-5xl font-semibold text-slate-950 dark:text-white">Rent premium gear for every project — fast, trusted, and hassle-free.</h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">Discover top equipment, book in minutes, and manage rentals from a modern marketplace designed for creators and professionals.</p>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link to="/categories">
                <Button className="min-w-[180px]">Explore categories</Button>
              </Link>
              <Link to="/products" className="text-sm font-semibold text-brand-600 hover:text-brand-700 dark:text-brand-400">View products <FiArrowRight className="inline" /></Link>
            </div>
            <Link to="/listings" className="group mt-6 block rounded-[32px] border border-slate-200 bg-slate-50 p-6 transition hover:border-brand-600 hover:bg-white dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-950">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.32em] text-brand-600">Quick start</p>
                  <h2 className="mt-3 text-2xl font-semibold text-slate-950 dark:text-white">Go to listings</h2>
                </div>
                <FiArrowRight size={24} className="text-brand-600 transition group-hover:translate-x-1" />
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-400">Click here to open the first page and begin browsing available rentals immediately.</p>
            </Link>
          </div>
          <div className="grid gap-4">
            {featured.map((item) => (
              <div key={item.id} className="rounded-[32px] border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-800/80 dark:bg-slate-900">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{item.name}</p>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 line-clamp-2">{item.description}</p>
                <div className="mt-4 flex items-center justify-between text-sm text-slate-600 dark:text-slate-300">
                  <span>{item.location}</span>
                  <span>₹{item.pricePerDay}/day</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {stats.map((stat) => (
          <StatsCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
        <div className="rounded-[36px] border border-slate-200/80 bg-white p-8 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Designed for modern rentals</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">Simplified booking with premium experience.</h2>
            </div>
            <Button variant="secondary">Learn more</Button>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {['Flexible dates', 'Verified owners', 'Fast approvals', 'Easy payments'].map((item) => (
              <div key={item} className="rounded-[28px] bg-slate-50 p-5 dark:bg-slate-900">
                <p className="font-semibold text-slate-900 dark:text-white">{item}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[36px] border border-slate-200/80 bg-white p-8 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
          <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">Quick actions</p>
          <div className="mt-8 grid gap-4">
            {[
              { label: 'Browse equipment', to: '/products' },
              { label: 'View categories', to: '/categories' },
              { label: 'Manage rentals', to: '/my-rentals' },
            ].map((item) => (
              <Link key={item.to} to={item.to} className="rounded-[28px] border border-slate-200 bg-slate-50 px-5 py-4 text-sm font-semibold text-slate-900 transition hover:border-brand-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
