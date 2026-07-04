import equipment from '../data/equipment'
import Button from '../components/Button'

const bookings = equipment.slice(0, 4).map((item, index) => ({
  id: item.id,
  name: item.name,
  status: index % 2 === 0 ? 'Completed' : 'Cancelled',
  price: item.pricePerWeek,
  date: index % 2 === 0 ? 'Jun 12 - Jun 18' : 'May 03 - May 09',
}))

export default function BookingHistoryPage() {
  return (
    <section className="space-y-10 pb-24 pt-6">
      <div className="rounded-[36px] border border-slate-200/80 bg-white p-8 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">Booking history</p>
            <h1 className="mt-3 text-4xl font-semibold text-slate-950 dark:text-white">Review your past rentals.</h1>
          </div>
          <Button variant="secondary">Download report</Button>
        </div>

        <div className="mt-10 grid gap-4">
          {bookings.map((booking) => (
            <div key={booking.id} className="rounded-[32px] border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-800/80 dark:bg-slate-900">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-lg font-semibold text-slate-950 dark:text-white">{booking.name}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{booking.date}</p>
                </div>
                <div className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  <p>Status: <span className={booking.status === 'Completed' ? 'font-semibold text-emerald-600 dark:text-emerald-300' : 'font-semibold text-red-600 dark:text-red-300'}>{booking.status}</span></p>
                  <p>Amount: ₹{booking.price}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
