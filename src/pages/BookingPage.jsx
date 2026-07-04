import { useForm } from 'react-hook-form'
import { FiCalendar, FiCreditCard, FiDollarSign, FiGift } from 'react-icons/fi'
import { formatCurrency } from '../utils/format'
import Button from '../components/Button'

export default function BookingPage() {
  const { register, handleSubmit, watch } = useForm({ defaultValues: { pickup: '', returnDate: '', coupon: '' } })
  const pickup = watch('pickup')
  const returnDate = watch('returnDate')
  const days = pickup && returnDate ? Math.max(1, Math.ceil((new Date(returnDate) - new Date(pickup)) / (1000 * 60 * 60 * 24))) : 0
  const pricePerDay = 75
  const subtotal = pricePerDay * days
  const deposit = 500
  const tax = Math.round(subtotal * 0.12)
  const total = subtotal + deposit + tax

  return (
    <section className="space-y-10 pb-24 pt-6">
      <div className="rounded-[36px] border border-slate-200/80 bg-white p-8 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
          <div className="space-y-6">
            <div>
              <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">Booking summary</p>
              <h1 className="mt-3 text-4xl font-semibold text-slate-950 dark:text-white">Confirm your rental details.</h1>
            </div>
            <div className="rounded-[32px] border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-800/80 dark:bg-slate-900">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Pickup date</p>
                  <input type="date" {...register('pickup')} className="mt-3 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Return date</p>
                  <input type="date" {...register('returnDate')} className="mt-3 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100" />
                </div>
              </div>
            </div>
            <div className="rounded-[32px] border border-slate-200/80 bg-white p-6 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
              <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Payment details</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">Review your booking costs before confirming the reservation.</p>
              <div className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl bg-slate-50 p-4 dark:bg-slate-900">
                    <p className="text-sm text-slate-500 dark:text-slate-400">Daily rate</p>
                    <p className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">{formatCurrency(pricePerDay)}</p>
                  </div>
                  <div className="rounded-3xl bg-slate-50 p-4 dark:bg-slate-900">
                    <p className="text-sm text-slate-500 dark:text-slate-400">Rental days</p>
                    <p className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">{days}</p>
                  </div>
                </div>
                <div className="rounded-3xl bg-slate-50 p-4 dark:bg-slate-900">
                  <div className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
                    <span>Subtotal</span>
                    <span>{formatCurrency(subtotal)}</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
                    <span>Deposit</span>
                    <span>{formatCurrency(deposit)}</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
                    <span>Taxes</span>
                    <span>{formatCurrency(tax)}</span>
                  </div>
                </div>
                <div className="rounded-3xl border border-brand-500 bg-brand-50 p-4 dark:bg-slate-900/80">
                  <div className="flex items-center justify-between text-sm text-brand-800 dark:text-brand-200">
                    <span>Total amount</span>
                    <span className="text-xl font-semibold">{formatCurrency(total)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[32px] border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-800/80 dark:bg-slate-900">
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Promo code</p>
              <div className="mt-4 flex items-center gap-3">
                <input type="text" {...register('coupon')} placeholder="Apply coupon" className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100" />
                <Button variant="accent" className="px-4 py-3">Apply</Button>
              </div>
              <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">Use code <span className="font-semibold">RENT10</span> for 10% off your next booking.</p>
            </div>
            <div className="rounded-[32px] border border-slate-200/80 bg-white p-6 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
              <div className="flex items-center gap-3 text-slate-700 dark:text-slate-200">
                <div className="rounded-3xl bg-slate-50 p-3 dark:bg-slate-800">
                  <FiCreditCard size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold">Secure checkout</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Payments are safe and protected.</p>
                </div>
              </div>
              <div className="mt-6 space-y-3 rounded-3xl bg-slate-50 p-4 dark:bg-slate-900">
                <div className="flex items-center gap-3">
                  <FiDollarSign className="text-brand-600" />
                  <span className="text-sm text-slate-600 dark:text-slate-300">No hidden fees</span>
                </div>
                <div className="flex items-center gap-3">
                  <FiCalendar className="text-brand-600" />
                  <span className="text-sm text-slate-600 dark:text-slate-300">Flexible cancellation</span>
                </div>
                <div className="flex items-center gap-3">
                  <FiGift className="text-brand-600" />
                  <span className="text-sm text-slate-600 dark:text-slate-300">Available offers</span>
                </div>
              </div>
            </div>
            <Button variant="primary" className="w-full py-4" onClick={handleSubmit(() => {})}>
              Continue to payment
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
