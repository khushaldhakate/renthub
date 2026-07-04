import { FiBell, FiCheckCircle, FiXCircle } from 'react-icons/fi'

const notifications = [
  { id: 1, title: 'Booking confirmed', detail: 'Your camera rental is confirmed for tomorrow.', status: 'success' },
  { id: 2, title: 'Payment received', detail: '₹2,400 payment credited for your recent trip.', status: 'success' },
  { id: 3, title: 'Pending return', detail: 'One of your items is due for return in 2 days.', status: 'warning' },
]

export default function NotificationsPage() {
  return (
    <section className="space-y-10 pb-24 pt-6">
      <div className="rounded-[36px] border border-slate-200/80 bg-white p-8 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">Notifications</p>
            <h1 className="mt-3 text-4xl font-semibold text-slate-950 dark:text-white">Stay updated with your rental alerts.</h1>
          </div>
          <button className="rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 dark:border-slate-700 dark:text-slate-200">Mark all read</button>
        </div>

        <div className="mt-8 space-y-4">
          {notifications.map((note) => (
            <div key={note.id} className="rounded-[32px] border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-lg font-semibold text-slate-950 dark:text-white">{note.title}</p>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{note.detail}</p>
                </div>
                <span className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold ${note.status === 'success' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300' : note.status === 'warning' ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}>
                  {note.status === 'success' ? <FiCheckCircle /> : <FiXCircle />}
                  {note.status === 'success' ? 'Success' : 'Action required'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
