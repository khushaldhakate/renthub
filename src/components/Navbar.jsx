import { Link, NavLink } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { FiHeart, FiMenu, FiMoon, FiSearch, FiSun, FiLogOut } from 'react-icons/fi'
import { toggleDarkMode, toggleSidebar } from '../redux/uiSlice'
import { logout } from '../redux/authSlice'

const navLinks = [
  { label: 'Listings', to: '/listings' },
  { label: 'Categories', to: '/categories' },
  { label: 'My Bookings', to: '/my-bookings' },
  { label: 'My Equipment', to: '/my-equipment' },
  { label: 'Reviews', to: '/reviews/view' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const dispatch = useDispatch()
  const darkMode = useSelector((state) => state.ui.darkMode)
  const userInfo = useSelector((state) => state.auth.userInfo)

  const handleLogout = () => {
    dispatch(logout())
  }

  return (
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

        <nav className="hidden items-center gap-8 xl:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-medium transition ${
                  isActive ? 'text-slate-900 dark:text-white' : 'text-slate-500 hover:text-slate-900 dark:text-slate-300'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => dispatch(toggleDarkMode())}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>
          {userInfo ? (
            <button
              onClick={handleLogout}
              className="hidden h-11 items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 xl:inline-flex"
            >
              <FiLogOut size={18} /> Log out
            </button>
          ) : (
            <Link
              to="/login"
              className="hidden h-11 items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 xl:inline-flex"
            >
              Log in
            </Link>
          )}
          <button
            onClick={() => dispatch(toggleSidebar())}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 xl:hidden"
            aria-label="Open menu"
          >
            <FiMenu size={20} />
          </button>
        </div>
      </div>
    </header>
  )
}
