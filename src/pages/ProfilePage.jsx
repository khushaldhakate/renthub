import { FiUser, FiMapPin, FiMail, FiPhone } from 'react-icons/fi'
import Button from '../components/Button'

export default function ProfilePage() {
  return (
    <section className="space-y-10 pb-24 pt-6">
      <div className="rounded-[36px] border border-slate-200/80 bg-white p-8 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">My profile</p>
            <h1 className="mt-3 text-4xl font-semibold text-slate-950 dark:text-white">Your account settings and preferences.</h1>
          </div>
          <Button variant="primary">Edit profile</Button>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-[32px] border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-800/80 dark:bg-slate-900">
            <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">Account</p>
            <div className="mt-6 space-y-4">
              <div className="flex items-center gap-3 rounded-3xl bg-white p-4 shadow-sm dark:bg-slate-950">
                <FiUser className="text-slate-500 dark:text-slate-400" />
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">Aarav Sharma</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Customer since 2023</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-3xl bg-white p-4 shadow-sm dark:bg-slate-950">
                <FiMail className="text-slate-500 dark:text-slate-400" />
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">aarav@example.com</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Primary email</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[32px] border border-slate-200/80 bg-white p-6 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
            <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">Contact</p>
            <div className="mt-6 space-y-4">
              <div className="flex items-center gap-3 rounded-3xl bg-slate-50 p-4 dark:bg-slate-900">
                <FiPhone className="text-slate-500 dark:text-slate-400" />
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">+91 98765 43210</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Mobile number</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-3xl bg-slate-50 p-4 dark:bg-slate-900">
                <FiMapPin className="text-slate-500 dark:text-slate-400" />
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">Bengaluru, India</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Default pickup location</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
