import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { setCredentials } from '../redux/authSlice'

export default function RegisterPage() {
  const { register, handleSubmit } = useForm({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      role: 'customer',
      location: '',
      phone: '',
    },
  })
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
      const response = await fetch('/api/users/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.message || 'Registration failed')
      }

      const data = await response.json()
      dispatch(setCredentials(data))
      toast.success('Account created successfully')
      navigate('/profile')
    } catch (error) {
      toast.error(error.message || 'Registration failed')
    }
  }

  return (
    <section className="space-y-8 pb-24 pt-6">
      <div className="mx-auto max-w-2xl rounded-[36px] border border-slate-200/80 bg-white p-10 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">Join RentHub</p>
          <h1 className="mt-4 text-4xl font-semibold text-slate-950 dark:text-white">Create your account and start renting.</h1>
          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">Sign up as a customer or owner and manage bookings with an easy dashboard.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6 md:grid-cols-2">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
            Full name
            <input
              type="text"
              {...register('name', { required: true })}
              className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            />
          </label>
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
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
            Role
            <select
              {...register('role')}
              className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            >
              <option value="customer">Customer</option>
              <option value="owner">Owner</option>
            </select>
          </label>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
            Location
            <input
              type="text"
              {...register('location')}
              className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            />
          </label>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
            Phone number
            <input
              type="tel"
              {...register('phone')}
              className="mt-3 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            />
          </label>

          <button type="submit" className="col-span-full rounded-3xl bg-brand-600 px-6 py-4 text-sm font-semibold text-white transition hover:bg-brand-700">
            Create account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-brand-600 hover:text-brand-700 dark:text-brand-400">
            Sign in
          </Link>
        </p>
      </div>
    </section>
  )
}
