import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiChevronRight } from 'react-icons/fi'

export default function CategoryCard({ category }) {
  return (
    <motion.div whileHover={{ y: -4 }} className="group overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-soft transition dark:border-slate-800/80 dark:bg-slate-950">
      <Link to="/listings" className="flex h-full flex-col gap-4 p-6">
        <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-100 text-2xl text-slate-700 dark:bg-slate-800 dark:text-slate-100">{category.icon}</div>
        <div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{category.name}</h3>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{category.description}</p>
        </div>
        <div className="mt-auto flex items-center justify-between text-sm text-brand-600 dark:text-brand-400">
          <span>{category.itemCount} items</span>
          <FiChevronRight />
        </div>
      </Link>
    </motion.div>
  )
}
