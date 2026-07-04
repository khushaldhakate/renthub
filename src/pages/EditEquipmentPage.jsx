import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Button from '../components/Button'
import equipment from '../data/equipment'

export default function EditEquipmentPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const item = useMemo(() => equipment.find((entry) => String(entry.id) === id) || equipment[0], [id])
  const [values, setValues] = useState({
    name: item.name,
    category: item.category,
    location: item.location,
    pricePerDay: item.pricePerDay,
    isAvailable: item.isAvailable,
  })

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target
    setValues((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  return (
    <section className="space-y-10 pb-24 pt-6">
      <div className="rounded-[36px] border border-slate-200/80 bg-white p-8 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">Edit equipment</p>
            <h1 className="mt-3 text-4xl font-semibold text-slate-950 dark:text-white">Update your listing details.</h1>
          </div>
          <Button variant="secondary" onClick={() => navigate('/my-equipment')}>Back to inventory</Button>
        </div>

        <form className="mt-10 grid gap-6 md:grid-cols-2">
          <label className="space-y-2 rounded-[28px] border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-100">Equipment name</span>
            <input type="text" name="name" value={values.name} onChange={handleChange} className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100" />
          </label>
          <label className="space-y-2 rounded-[28px] border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-100">Category</span>
            <input type="text" name="category" value={values.category} onChange={handleChange} className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100" />
          </label>
          <label className="space-y-2 rounded-[28px] border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-100">Location</span>
            <input type="text" name="location" value={values.location} onChange={handleChange} className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100" />
          </label>
          <label className="space-y-2 rounded-[28px] border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-100">Price per day</span>
            <input type="number" name="pricePerDay" value={values.pricePerDay} onChange={handleChange} className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100" />
          </label>
          <label className="flex items-center gap-3 rounded-[28px] border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
            <input type="checkbox" name="isAvailable" checked={values.isAvailable} onChange={handleChange} className="h-5 w-5 rounded-md border-slate-300 text-brand-600" />
            <span className="text-sm text-slate-700 dark:text-slate-100">Available for booking</span>
          </label>
        </form>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
          <Button variant="primary" onClick={() => navigate('/my-equipment')}>Save changes</Button>
          <Button variant="secondary" onClick={() => navigate('/my-equipment')}>Cancel</Button>
        </div>
      </div>
    </section>
  )
}
