import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiCalendar, FiCheckCircle, FiX, FiArrowRight } from 'react-icons/fi'
import Button from '../components/Button'
import equipment from '../data/equipment'

const initialBookings = equipment.slice(0, 5).map((item, index) => ({
  id: item.id,
  title: item.name,
  dates: index % 2 === 0 ? 'Jul 05 - Jul 08' : 'Jul 12 - Jul 16',
  amount: item.pricePerWeek,
  status: index === 0 ? 'Active' : index === 1 ? 'Pending' : 'Completed',
}))

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState(initialBookings)

  const cancelBooking = (id) => {
    setBookings((current) =>
      current.map((booking) =>
        booking.id === id
          ? { ...booking, status: 'Cancelled' }
          : booking
      )
    )
  }

  return (
    <section className="space-y-10 pb-24 pt-6">
      <div className="rounded-[36px] border border-slate-200/80 bg-white p-8 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">My bookings</p>
            <h1 className="mt-3 text-4xl font-semibold text-slate-950 dark:text-white">Your upcoming rentals and booking activity.</h1>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link to="/booking-history" className="text-sm font-semibold text-brand-600 hover:text-brand-700 dark:text-brand-400">Booking history</Link>
            <Link to="/listings">
              <Button variant="primary">Book equipment</Button>
            </Link>
          </div>
        </div>

        <div className="mt-10 grid gap-4">
          {bookings.map((booking) => (
            <div key={booking.id} className="rounded-[32px] border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-800/80 dark:bg-slate-900">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-lg font-semibold text-slate-950 dark:text-white">{booking.title}</p>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{booking.dates}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">{booking.status}</span>
                  {booking.status === 'Active' || booking.status === 'Pending' ? (
                    <Button variant="secondary" onClick={() => cancelBooking(booking.id)}>Cancel booking</Button>
                  ) : null}
                </div>
              </div>
              <div className="mt-6 flex items-center justify-between gap-4 text-sm text-slate-600 dark:text-slate-300">
                <div className="inline-flex items-center gap-2">
                  <FiCalendar />
                  <span>{booking.dates}</span>
                </div>
                <div className="inline-flex items-center gap-2">
                  <FiCheckCircle />
                  <span>₹{booking.amount}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
