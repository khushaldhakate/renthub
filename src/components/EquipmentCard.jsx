import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiHeart, FiMapPin } from 'react-icons/fi'
import Rating from './Rating'
import Button from './Button'

export default function EquipmentCard({ item }) {
  return (
    <motion.article whileHover={{ y: -6 }} className="group overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-soft transition dark:border-slate-800/80 dark:bg-slate-950">
      <div className="relative overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img src={item.images[0]} alt={item.name} className="h-56 w-full object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 bg-gradient-to-t from-slate-950/80 to-transparent px-4 py-3 text-white backdrop-blur-sm">
          <span className="rounded-full bg-black/60 px-3 py-1 text-xs uppercase tracking-[0.18em]">{item.category}</span>
          <button className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-white transition hover:bg-white/20">
            <FiHeart size={18} />
          </button>
        </div>
      </div>
      <div className="p-6">
        <Link to={`/details/${item.slug}`} className="group-hover:text-brand-600">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{item.name}</h3>
        </Link>
        <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{item.description}</p>
        <div className="mt-4 flex items-center justify-between gap-4 text-slate-600 dark:text-slate-300">
          <Rating value={item.rating} count={item.reviewCount} />
          <div className="inline-flex items-center gap-1 text-sm"><FiMapPin size={14} /> {item.location}</div>
        </div>
        <div className="mt-6 flex items-center justify-between gap-4">
          <div>
            <span className="block text-sm text-slate-500 dark:text-slate-400">From</span>
            <p className="text-xl font-semibold text-slate-900 dark:text-slate-100">₹{item.pricePerDay}/day</p>
          </div>
          <Button variant="primary" as={Link} to={`/details/${item.slug}`} className="px-4 py-2 text-sm">
            View
          </Button>
        </div>
      </div>
    </motion.article>
  )
}
