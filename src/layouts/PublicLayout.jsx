import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import { FiSun, FiMoon } from 'react-icons/fi'
import { toggleDarkMode } from '../redux/uiSlice'
import Footer from '../components/Footer'

export default function PublicLayout({ children }) {
  const dispatch = useDispatch()
  const darkMode = useSelector((state) => state.ui.darkMode)

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/95">
        <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-4 md:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-900 text-white shadow-soft">
              RH
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">RentHub</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Rent Anything. Anytime.</p>
            </div>
          </Link>

          <div className="flex items-center gap-4">
            <button
              onClick={() => dispatch(toggleDarkMode())}
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <FiSun size={18} /> : <FiMoon size={18} />}
            </button>
            
            <Link
              to="/login"
              className="h-11 inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
            >
              Log in
            </Link>
            
            <Link
              to="/register"
              className="h-11 inline-flex items-center gap-2 rounded-2xl bg-brand-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 dark:bg-brand-600 dark:hover:bg-brand-700"
            >
              Register
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-grow pt-28 px-4 md:px-6 lg:px-8 pb-12">
        <motion.div
          key="public-content"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.2 }}
          className="max-w-[1400px] mx-auto w-full"
        >
          {children}
        </motion.div>
      </main>
      <Footer />
    </div>
  )
}
