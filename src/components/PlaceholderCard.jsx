export default function PlaceholderCard({ label }) {
  return (
    <div className="rounded-[28px] border border-dashed border-slate-300/70 bg-white p-8 text-center text-slate-500 shadow-sm dark:border-slate-700 dark:bg-slate-950 dark:text-slate-400">
      <p className="text-sm font-medium">{label}</p>
    </div>
  )
}
