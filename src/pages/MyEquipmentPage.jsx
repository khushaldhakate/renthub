import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiEdit3, FiEye, FiTrash2, FiPlus } from 'react-icons/fi'
import Button from '../components/Button'
import equipment from '../data/equipment'

export default function MyEquipmentPage() {
  const [items, setItems] = useState(equipment.slice(0, 6))
  const activeCount = useMemo(() => items.filter((item) => item.isAvailable).length, [items])

  const removeItem = (id) => {
    setItems((current) => current.filter((item) => item.id !== id))
  }

  return (
    <section className="space-y-10 pb-24 pt-6">
      <div className="rounded-[36px] border border-slate-200/80 bg-white p-8 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">My equipment</p>
            <h1 className="mt-3 text-4xl font-semibold text-slate-950 dark:text-white">Manage your listings and availability.</h1>
          </div>
          <Link to="/equipment/add">
            <Button variant="primary" className="inline-flex items-center gap-2"><FiPlus /> Add equipment</Button>
          </Link>
        </div>

        <div className="mt-8 rounded-[32px] border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-800/80 dark:bg-slate-900">
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 dark:text-slate-300">
            <span>{items.length} listings</span>
            <span className="h-1 w-1 rounded-full bg-slate-300" />
            <span>{activeCount} active</span>
            <span className="h-1 w-1 rounded-full bg-slate-300" />
            <span>{items.length - activeCount} booked</span>
          </div>
        </div>

        <div className="mt-10 grid gap-4">
          {items.map((item) => (
            <div key={item.id} className="rounded-[32px] border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800/80 dark:bg-slate-950">
              <div className="grid gap-4 lg:grid-cols-[1fr_220px] lg:items-center">
                <div>
                  <p className="text-lg font-semibold text-slate-950 dark:text-white">{item.name}</p>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{item.category} • {item.location}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className={`rounded-full px-3 py-2 text-sm font-semibold ${item.isAvailable ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300'}`}>
                    {item.isAvailable ? 'Available' : 'Booked'}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                <span>₹{item.pricePerDay}/day</span>
                <span className="h-1 w-1 rounded-full bg-slate-300" />
                <span>{item.rating} ★</span>
                <span className="h-1 w-1 rounded-full bg-slate-300" />
                <span>{item.reviewCount} reviews</span>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link to={`/details/${item.slug}`}>
                  <Button variant="secondary" className="inline-flex items-center gap-2"><FiEye /> View</Button>
                </Link>
                <Link to={`/equipment/edit/${item.id}`}>
                  <Button variant="secondary" className="inline-flex items-center gap-2"><FiEdit3 /> Edit</Button>
                </Link>
                <Button variant="danger" className="inline-flex items-center gap-2" onClick={() => removeItem(item.id)}><FiTrash2 /> Delete</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
