import { FiBell, FiBriefcase, FiCreditCard, FiHeart, FiShield, FiTrendingUp, FiUser, FiCalendar } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import equipment from '../data/equipment'
import StatsCard from '../components/StatsCard'
import Button from '../components/Button'

const stats = [
  { title: 'Current rentals', value: '3', label: 'Active bookings', icon: <FiBriefcase size={20} /> },
  { title: 'Saved listings', value: '14', label: 'Items in wishlist', icon: <FiHeart size={20} /> },
  { title: 'Upcoming returns', value: '2', label: 'Need to return soon', icon: <FiShield size={20} /> },
  { title: 'Spend this month', value: '₹12.4K', label: 'Estimated rental cost', icon: <FiTrendingUp size={20} /> },
]

export default function CustomerDashboard() {
  return (
    <section className="space-y-10 pb-24 pt-6">
      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <div className="rounded-[36px] border border-slate-200/80 bg-white p-8 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">Customer dashboard</p>
              <h1 className="mt-3 text-4xl font-semibold text-slate-950 dark:text-white">Manage your rentals, wishlist and bookings.</h1>
            </div>
            <Button variant="primary">New booking</Button>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((item) => (
              <StatsCard key={item.title} {...item} />
            ))}
          </div>
          <div className="mt-8 rounded-[32px] border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-800/80 dark:bg-slate-900">
            <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">User dashboard</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <Link to="/profile" className="rounded-[28px] border border-slate-200 bg-white p-6 text-center transition hover:border-brand-500 dark:border-slate-800 dark:bg-slate-950">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-100 text-brand-600 dark:bg-slate-800">
                  <FiUser size={20} />
                </div>
                <p className="mt-4 text-lg font-semibold text-slate-950 dark:text-white">My Profile</p>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Update account details and preferences.</p>
              </Link>
              <Link to="/my-equipment" className="rounded-[28px] border border-slate-200 bg-white p-6 text-center transition hover:border-brand-500 dark:border-slate-800 dark:bg-slate-950">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-100 text-brand-600 dark:bg-slate-800">
                  <FiCalendar size={20} />
                </div>
                <p className="mt-4 text-lg font-semibold text-slate-950 dark:text-white">My Equipment</p>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Manage your listings, add or edit gear.</p>
              </Link>
              <Link to="/my-bookings" className="rounded-[28px] border border-slate-200 bg-white p-6 text-center transition hover:border-brand-500 dark:border-slate-800 dark:bg-slate-950">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-100 text-brand-600 dark:bg-slate-800">
                  <FiCalendar size={20} />
                </div>
                <p className="mt-4 text-lg font-semibold text-slate-950 dark:text-white">My Bookings</p>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">View active and upcoming booking details.</p>
              </Link>
            </div>
          </div>
          <div className="mt-8 rounded-[32px] border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-800/80 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">Current rentals</p>
                <h2 className="mt-3 text-2xl font-semibold text-slate-950 dark:text-white">Active equipment</h2>
              </div>
              <Button variant="secondary">View all</Button>
            </div>
            <div className="mt-6 space-y-4">
              {equipment.slice(0, 3).map((item) => (
                <div key={item.id} className="flex flex-col gap-4 rounded-[28px] border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-950 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{item.name}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Return due in 3 days</p>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                    <span>{item.location}</span>
                    <span>₹{item.pricePerDay}/day</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="rounded-[32px] border border-slate-200/80 bg-white p-6 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
            <div className="flex items-center justify-between">
              <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">Notifications</p>
              <FiBell className="text-slate-500 dark:text-slate-400" />
            </div>
            <div className="mt-6 space-y-4">
              {['Your booking is confirmed', 'New promo available', 'Return reminder due'].map((note) => (
                <div key={note} className="rounded-3xl bg-slate-50 p-4 dark:bg-slate-900">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{note}</p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Check the details in your booking page.</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[32px] border border-slate-200/80 bg-white p-6 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
            <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">Quick actions</p>
            <div className="mt-6 grid gap-3">
              <Button variant="secondary">View wishlist</Button>
              <Button variant="secondary">Compare equipment</Button>
              <Button variant="secondary">Manage profile</Button>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
