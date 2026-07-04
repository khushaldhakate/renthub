import { FiCheckCircle, FiSlash } from 'react-icons/fi'
import equipment from '../data/equipment'
import Button from '../components/Button'

const compareItems = equipment.slice(0, 3)
const specs = ['Brand', 'Price / day', 'Deposit', 'Rating', 'Availability', 'Location']

export default function ComparePage() {
  return (
    <section className="space-y-10 pb-24 pt-6">
      <div className="rounded-[36px] border border-slate-200/80 bg-white p-8 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">Compare gear</p>
            <h1 className="mt-3 text-4xl font-semibold text-slate-950 dark:text-white">Choose the best equipment side-by-side.</h1>
          </div>
          <Button variant="primary">Compare</Button>
        </div>

        <div className="mt-10 overflow-x-auto">
          <table className="min-w-full border-separate border-spacing-0 text-left text-sm text-slate-600 dark:text-slate-300">
            <thead>
              <tr>
                <th className="rounded-l-[32px] bg-slate-50 px-6 py-4 dark:bg-slate-900">Specification</th>
                {compareItems.map((item) => (
                  <th key={item.id} className="bg-slate-50 px-6 py-4 dark:bg-slate-900">{item.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {specs.map((name) => (
                <tr key={name} className="border-t border-slate-200 dark:border-slate-800">
                  <td className="px-6 py-5 font-semibold text-slate-900 dark:text-slate-100">{name}</td>
                  {compareItems.map((item) => (
                    <td key={`${item.id}-${name}`} className="px-6 py-5">
                      {name === 'Brand' && item.brand}
                      {name === 'Price / day' && `₹${item.pricePerDay}`}
                      {name === 'Deposit' && `₹${item.deposit}`}
                      {name === 'Rating' && `${item.rating} ★`}
                      {name === 'Availability' && (item.isAvailable ? <span className="inline-flex items-center gap-2 text-emerald-600 dark:text-emerald-300"><FiCheckCircle /> Available</span> : <span className="inline-flex items-center gap-2 text-red-500 dark:text-red-300"><FiSlash /> Booked</span>) }
                      {name === 'Location' && item.location}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
