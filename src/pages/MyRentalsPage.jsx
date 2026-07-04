import { FiCalendar, FiCheckCircle, FiClock } from 'react-icons/fi'
import equipment from '../data/equipment'
import Button from '../components/Button'
import { formatCurrency } from '../utils/format'

const rentals = equipment.slice(0, 3).map((item, index) => ({
  id: item.id,
  name: item.name,
  location: item.location,
  price: item.pricePerDay,
  status: index === 0 ? 'Active' : 'Upcoming',
  dueDate: index === 0 ? 'Jul 08' : 'Jul 16',
}))

export default function MyRentalsPage() {
  return (
    <section className="space-y-10 pb-24 pt-6">
      <div className="rounded-[36px] border border-slate-200/80 bg-white p-8 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">My rentals</p>
            <h1 className="mt-3 text-4xl font-semibold text-slate-950 dark:text-white">Track your current bookings.</h1>
          </div>
          <Button variant="primary">New booking</Button>
        </div>

        <div className="mt-10 grid gap-4">
          {rentals.map((rental) => (
            <div key={rental.id} className="rounded-[32px] border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-800/80 dark:bg-slate-900">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{rental.name}</p>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{rental.location}</p>
                </div>
                <div className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  <p>Status: <span className="font-semibold text-slate-900 dark:text-white">{rental.status}</span></p>
                  <p>Due date: {rental.dueDate}</p>
                  <p>Price: {formatCurrency(rental.price)}</p>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button variant="secondary">View details</Button>
                <Button variant="accent">Extend rental</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
