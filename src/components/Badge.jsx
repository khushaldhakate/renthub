export default function Badge({ children, variant = 'soft' }) {
  const variants = {
    soft: 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200',
    success: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-200',
    danger: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200',
    accent: 'bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-200',
  }
  return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${variants[variant]}`}>{children}</span>
}
