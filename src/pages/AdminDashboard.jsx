import { FiShield, FiSettings, FiStar } from 'react-icons/fi'
import StatsCard from '../components/StatsCard'
import Button from '../components/Button'

const stats = [
  { title: 'Total users', value: '12.4K', label: 'Customers + owners', icon: <FiStar size={20} /> },
  { title: 'Active listings', value: '548', label: 'Equipment live', icon: <FiSettings size={20} /> },
  { title: 'Tickets', value: '18', label: 'Support open', icon: <FiShield size={20} /> },
]

export default function AdminDashboard() {
  return (
    <section className="space-y-10 pb-24 pt-6">
      <div className="rounded-[36px] border border-slate-200/80 bg-white p-8 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">Admin dashboard</p>
            <h1 className="mt-3 text-4xl font-semibold text-slate-950 dark:text-white">Oversee platform health and listings.</h1>
          </div>
          <Button variant="primary">Review reports</Button>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {stats.map((item) => (
            <StatsCard key={item.title} {...item} />
          ))}
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[32px] border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-800/80 dark:bg-slate-900">
            <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">System health</p>
            <div className="mt-6 space-y-4">
              {[
                '99.97% uptime',
                '30 pending verifications',
                '5 policy flag reviews',
              ].map((message) => (
                <div key={message} className="rounded-3xl bg-white p-4 shadow-sm dark:bg-slate-950">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{message}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[32px] border border-slate-200/80 bg-white p-6 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
            <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">Actions</p>
            <div className="mt-6 grid gap-3">
              <Button variant="secondary">Manage users</Button>
              <Button variant="secondary">Approve listings</Button>
              <Button variant="secondary">Audit policies</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
