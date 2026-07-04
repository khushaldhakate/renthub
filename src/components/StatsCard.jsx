export default function StatsCard({ title, value, label, icon }) {
  return (
    <div className="rounded-[28px] border border-slate-200/80 bg-white p-6 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
      <div className="mb-4 text-sm font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">{title}</div>
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-3xl font-semibold text-slate-900 dark:text-slate-100">{value}</p>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{label}</p>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-100">{icon}</div>
      </div>
    </div>
  )
}
