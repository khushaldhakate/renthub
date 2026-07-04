import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { setCredentials } from '../redux/authSlice'

export default function LoginPage() {
  const { register, handleSubmit } = useForm({ defaultValues: { email: '', password: '' } })
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const userInfo = useSelector((state) => state.auth.userInfo)

  useEffect(() => {
    if (userInfo) {
      navigate('/profile')
    }
  }, [userInfo, navigate])

  const onSubmit = async (values) => {
    try {
      const response = await fetch('/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.message || 'Invalid login credentials')
      }

      const data = await response.json()
      dispatch(setCredentials(data))
      toast.success('Logged in successfully')
      navigate('/profile')
    } catch (error) {
      toast.error(error.message || 'Login failed')
    }
  }

  return (
    <section className="space-y-8 pb-24 pt-6">
      <div className="mx-auto max-w-2xl rounded-[36px] border border-slate-200/80 bg-white p-10 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">Welcome back</p>
          <h1 className="mt-4 text-4xl font-semibold text-slate-950 dark:text-white">Sign in to continue renting.</h1>
          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">Access your bookings, equipment, and dashboard securely.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
            Email address
            <input
              type="email"
              {...register('email', { required: true })}
              className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            />
          </label>

          <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
            Password
            <input
              type="password"
              {...register('password', { required: true })}
              className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            />
          </label>

          <button type="submit" className="w-full rounded-3xl bg-brand-600 px-6 py-4 text-sm font-semibold text-white transition hover:bg-brand-700">
            Sign in
          </button>
        </form>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <article className="rounded-[32px] border border-slate-200/80 bg-slate-50 p-6 shadow-sm dark:border-slate-800/80 dark:bg-slate-950">
            <p className="text-sm uppercase tracking-[0.32em] text-brand-600 dark:text-brand-400">Customer</p>
            <h3 className="mt-4 text-2xl font-semibold text-slate-950 dark:text-white">Rent equipment fast</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">Customers can browse listings, book gear, and manage rentals from their personal dashboard.</p>
            <Link
              to="/register?role=customer"
              className="mt-6 inline-flex rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
            >
              Create customer account
            </Link>
          </article>

          <article className="rounded-[32px] border border-slate-200/80 bg-slate-50 p-6 shadow-sm dark:border-slate-800/80 dark:bg-slate-950">
            <p className="text-sm uppercase tracking-[0.32em] text-brand-600 dark:text-brand-400">Owner</p>
            <h3 className="mt-4 text-2xl font-semibold text-slate-950 dark:text-white">Manage your rentals</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">Owners can list equipment, approve bookings, and grow their rental business with ease.</p>
            <Link
              to="/register?role=owner"
              className="mt-6 inline-flex rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
            >
              Create owner account
            </Link>
          </article>
        </div>

        <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
          New to RentHub?{' '}
          <Link to="/register" className="font-semibold text-brand-600 hover:text-brand-700 dark:text-brand-400">
            Create an account
          </Link>
        </p>
      </div>
    </section>
  )
}
