import { Link } from 'react-router-dom'
import { FiArrowUpRight } from 'react-icons/fi'

const footerLinks = [
  { label: 'Privacy', to: '/about' },
  { label: 'Terms', to: '/about' },
  { label: 'Support', to: '/contact' },
]

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white/95 py-8 dark:border-slate-800/80 dark:bg-slate-950/95">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-4 md:px-6 lg:px-8 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">RentHub</p>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Modern equipment rental marketplace built for creators, adventurers, and pros.</p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          {footerLinks.map((link) => (
            <Link key={link.to} to={link.to} className="inline-flex items-center gap-2 text-sm text-slate-500 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100">
              {link.label}
              <FiArrowUpRight size={14} />
            </Link>
          ))}
        </div>
      </div>
    </footer>
  )
}
