import { FiMapPin, FiMail, FiPhone } from 'react-icons/fi'
import Button from '../components/Button'

export default function ContactPage() {
  return (
    <section className="space-y-10 pb-24 pt-6">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[36px] border border-slate-200/80 bg-white p-8 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
          <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">Contact us</p>
          <h1 className="mt-3 text-4xl font-semibold text-slate-950 dark:text-white">Need help? Reach out to the RentHub team.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            Our support team is available to help with bookings, account questions, and rental guidance.
          </p>

          <div className="mt-10 space-y-6">
            <div className="rounded-[32px] border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-800/80 dark:bg-slate-900">
              <div className="flex items-center gap-4 text-slate-950 dark:text-white">
                <FiMail size={20} />
                <div>
                  <p className="font-semibold">support@renthub.in</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">General inquiries</p>
                </div>
              </div>
            </div>
            <div className="rounded-[32px] border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-800/80 dark:bg-slate-900">
              <div className="flex items-center gap-4 text-slate-950 dark:text-white">
                <FiPhone size={20} />
                <div>
                  <p className="font-semibold">+91 1800 123 4567</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Customer support</p>
                </div>
              </div>
            </div>
            <div className="rounded-[32px] border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-800/80 dark:bg-slate-900">
              <div className="flex items-center gap-4 text-slate-950 dark:text-white">
                <FiMapPin size={20} />
                <div>
                  <p className="font-semibold">Head office, Bengaluru</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Pickup and support center</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-[36px] border border-slate-200/80 bg-white p-8 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
          <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">Send a message</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">We’ll get back to you within 24 hours.</h2>

          <form className="mt-8 space-y-5">
            <input className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 outline-none transition focus:border-brand-500 dark:border-slate-800 dark:bg-slate-950 dark:text-white" placeholder="Your name" />
            <input className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 outline-none transition focus:border-brand-500 dark:border-slate-800 dark:bg-slate-950 dark:text-white" placeholder="Email address" />
            <textarea className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 outline-none transition focus:border-brand-500 dark:border-slate-800 dark:bg-slate-950 dark:text-white" rows="6" placeholder="Message" />
            <Button variant="primary">Send message</Button>
          </form>
        </div>
      </div>
    </section>
  )
}
