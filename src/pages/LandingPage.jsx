import { Link } from 'react-router-dom'
import { FiArrowRight, FiTrendingUp } from 'react-icons/fi'
import categories from '../data/categories'
import equipment from '../data/equipment'
import owners from '../data/owners'
import CategoryCard from '../components/CategoryCard'
import EquipmentCard from '../components/EquipmentCard'
import StatsCard from '../components/StatsCard'
import Button from '../components/Button'

const topStats = [
  { title: 'Monthly rentals', value: '2.4K', label: 'Active bookings this month', icon: <FiTrendingUp size={20} /> },
  { title: 'Trusted owners', value: '10+', label: 'Verified rental partners', icon: <FiArrowRight size={20} /> },
  { title: 'Satisfaction', value: '98%', label: 'Average review score', icon: <FiTrendingUp size={20} /> },
]

export default function LandingPage() {
  return (
    <section className="space-y-24 pb-24 pt-6 lg:pt-10">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-3 rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            New launch · Explore premium gear for summer shoots
          </div>
          <div className="max-w-2xl space-y-6">
            <p className="text-sm uppercase tracking-[0.4em] text-brand-600">Welcome to RentHub</p>
            <h1 className="text-5xl font-semibold tracking-tight text-slate-950 dark:text-white md:text-6xl">Rent anything for your next story or project.</h1>
            <p className="max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">Discover premium cameras, drones, bikes, projectors, and more from trusted owners across India. Book with confidence and pay only for the days you need.</p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link to="/listings">
              <Button className="min-w-[160px]">Browse equipment</Button>
            </Link>
            <Link to="/dashboard/customer" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-slate-900 dark:text-slate-200 dark:hover:text-white">
              Explore dashboards <FiArrowRight />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {topStats.map((stat) => (
              <StatsCard key={stat.title} {...stat} />
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-brand-600 via-sky-500 to-cyan-400 p-8 text-white shadow-soft">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.35),_transparent_46%)]" />
          <div className="relative space-y-8">
            <div className="rounded-3xl bg-white/10 p-5 backdrop-blur-sm">
              <p className="text-sm uppercase tracking-[0.24em] text-white/80">Featured collection</p>
              <h2 className="mt-4 text-3xl font-semibold">Gear ready for your next shoot</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {equipment.slice(0, 4).map((item) => (
                <article key={item.id} className="rounded-[32px] border border-white/20 bg-white/10 p-5 shadow-soft">
                  <p className="text-sm text-white/80">{item.category}</p>
                  <h3 className="mt-3 text-lg font-semibold">{item.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/80 line-clamp-3">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>

      <section className="space-y-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Popular categories</p>
            <h2 className="mt-2 text-3xl font-semibold text-slate-950 dark:text-white">Browse by category</h2>
          </div>
          <Link to="/listings" className="text-sm font-semibold text-brand-600 hover:text-brand-700 dark:text-brand-400">View all categories</Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {categories.slice(0, 6).map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Trusted partners</p>
            <h2 className="mt-2 text-3xl font-semibold text-slate-950 dark:text-white">Top rental shops</h2>
          </div>
          <Link to="/dashboard/owner" className="text-sm font-semibold text-brand-600 hover:text-brand-700 dark:text-brand-400">See all owners</Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {owners.slice(0, 3).map((owner) => (
            <article key={owner.id} className="overflow-hidden rounded-[28px] border border-slate-200/80 bg-white p-6 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
              <div className="flex items-center gap-4">
                <img src={owner.avatar} alt={owner.name} className="h-16 w-16 rounded-3xl object-cover" />
                <div>
                  <p className="text-lg font-semibold text-slate-950 dark:text-slate-100">{owner.name}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{owner.location}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">{owner.description}</p>
              <div className="mt-5 flex items-center justify-between gap-4 text-sm text-slate-500 dark:text-slate-400">
                <span>{owner.equipmentCount} items</span>
                <span>{owner.rating} ★</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Featured gear</p>
            <h2 className="mt-2 text-3xl font-semibold text-slate-950 dark:text-white">Popular equipment</h2>
          </div>
          <Link to="/listings" className="text-sm font-semibold text-brand-600 hover:text-brand-700 dark:text-brand-400">Explore all equipment</Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {equipment.filter((item) => item.isFeatured).slice(0, 6).map((item) => (
            <EquipmentCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section className="rounded-[32px] bg-slate-900 px-8 py-12 text-white shadow-soft dark:bg-slate-800">
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-emerald-300">How it works</p>
            <h2 className="mt-4 text-4xl font-semibold">Find, book, and rent in minutes.</h2>
            <p className="mt-4 max-w-xl text-lg leading-8 text-slate-300">Search listings, compare equipment, confirm dates, and get ready to capture your next adventure.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {['Search gear', 'Choose the right owner', 'Book dates', 'Pick up or delivery'].map((step) => (
              <div key={step} className="rounded-[28px] bg-white/10 p-6">
                <p className="font-semibold">{step}</p>
                <p className="mt-2 text-sm text-slate-300">Experience a premium booking workflow built for creators and pros.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-8 xl:grid-cols-[1fr_0.9fr]">
        <div className="rounded-[32px] bg-white p-10 shadow-soft dark:bg-slate-950">
          <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">Hear from creators</h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-400">“RentHub helped us move faster on shoot days with dependable gear and clear booking details.”</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {['Smooth booking', 'Premium selection', 'Trusted owners', 'Easy pickup'].map((item) => (
              <div key={item} className="rounded-3xl border border-slate-200/80 bg-slate-50 p-5 dark:border-slate-800/80 dark:bg-slate-900">
                <p className="font-semibold text-slate-900 dark:text-white">{item}</p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Trusted by photographers, event planners, outdoor crews and production houses.</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[32px] bg-slate-50 p-10 shadow-soft dark:bg-slate-950">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Newsletter</p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-950 dark:text-white">Stay ahead of new rentals and exclusive offers.</h2>
          <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400">Get curated gear recommendations and event-ready deals straight to your inbox.</p>
          <form className="mt-8 flex flex-col gap-3 sm:flex-row">
            <input type="email" placeholder="Enter your email" className="flex-1 rounded-3xl border border-slate-200 bg-white px-5 py-4 text-sm text-slate-900 outline-none transition focus:border-brand-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100" />
            <Button type="submit" className="min-w-[180px]">Subscribe</Button>
          </form>
        </div>
      </section>
    </section>
  )
}
