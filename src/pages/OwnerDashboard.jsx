import { FiBarChart2, FiBox, FiDollarSign, FiUsers } from 'react-icons/fi'
import StatsCard from '../components/StatsCard'
import equipment from '../data/equipment'
import Button from '../components/Button'

const stats = [
  { title: 'Revenue', value: '₹1.2M', label: 'This quarter', icon: <FiDollarSign size={20} /> },
  { title: 'Bookings', value: '328', label: 'Confirmed requests', icon: <FiBox size={20} /> },
  { title: 'Active listings', value: '24', label: 'Live equipment', icon: <FiBarChart2 size={20} /> },
  { title: 'Followers', value: '4.8K', label: 'Trusted customers', icon: <FiUsers size={20} /> },
]

export default function OwnerDashboard() {
  return (
    <section className="space-y-10 pb-24 pt-6">
      <div className="rounded-[36px] border border-slate-200/80 bg-white p-8 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">Owner dashboard</p>
            <h1 className="mt-3 text-4xl font-semibold text-slate-950 dark:text-white">Track revenue, inventory, and requests.</h1>
          </div>
          <Button variant="primary">Create new listing</Button>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => (
            <StatsCard key={item.title} {...item} />
          ))}
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[32px] border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-800/80 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">Revenue chart</p>
              <span className="text-sm font-semibold text-slate-900 dark:text-white">+$18.5K</span>
            </div>
            <div className="mt-8 h-52 rounded-[28px] bg-gradient-to-br from-brand-500 to-cyan-400 p-6 text-white shadow-soft">
              <p className="text-sm uppercase tracking-[0.32em]">Monthly revenue</p>
              <p className="mt-4 text-4xl font-semibold">₹198,400</p>
              <p className="mt-2 text-sm text-white/80">Bookings and payments are updated in real time.</p>
            </div>
          </div>
          <div className="rounded-[32px] border border-slate-200/80 bg-white p-6 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
            <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">Inventory status</p>
            <div className="mt-6 grid gap-3">
              {equipment.slice(0, 4).map((item) => (
                <div key={item.id} className="rounded-3xl border border-slate-200 p-4 dark:border-slate-800">
                  <p className="font-semibold text-slate-900 dark:text-white">{item.name}</p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{item.isAvailable ? 'Available' : 'Booked'}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
