import { FiStar } from 'react-icons/fi'

export default function Rating({ value, count }) {
  return (
    <div className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
      <div className="flex items-center gap-1 text-amber-500">
        <FiStar />
        <span className="font-semibold">{value.toFixed(1)}</span>
      </div>
      <span>({count})</span>
    </div>
  )
}
