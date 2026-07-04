import { NavLink, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { FiX, FiHome, FiShoppingBag, FiHeart, FiCalendar, FiUser, FiLogOut, FiBell } from 'react-icons/fi'
import { logout } from '../redux/authSlice'

const navItems = [
  { label: 'Home', to: '/', icon: FiHome },
  { label: 'Browse Equipment', to: '/listings', icon: FiShoppingBag },
  { label: 'Wishlist', to: '/wishlist', icon: FiHeart },
  { label: 'My Bookings', to: '/my-bookings', icon: FiCalendar },
  { label: 'Notifications', to: '/notifications', icon: FiBell },
  { label: 'Profile', to: '/profile', icon: FiUser },
]

export default function CustomerSidebar({ open, onClose }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const userInfo = useSelector((state) => state.auth.userInfo)

  const handleLogout = () => {
    dispatch(logout())
    onClose()
    navigate('/login')
  }

  return (
    <div className={`fixed inset-0 z-50 transition ${open ? 'visible' : 'invisible'} lg:hidden`}>
      {/* Background Overlay */}
      <div
        className={`absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
      />
      {/* Sidebar Content */}
      <aside
        className={`absolute right-0 top-0 h-full w-[280px] flex flex-col bg-white shadow-soft dark:bg-slate-950 ${
          open ? 'translate-x-0' : 'translate-x-full'
        } transition-transform duration-300`}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-5 dark:border-slate-800">
          <div>
            <p className="text-lg font-semibold text-slate-900 dark:text-slate-100">Customer Menu</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">Navigate RentHub</p>
          </div>
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 text-slate-700 transition hover:border-slate-300 dark:border-slate-800 dark:text-slate-200"
            onClick={onClose}
            aria-label="Close menu"
          >
            <FiX size={20} />
          </button>
        </div>

        <nav className="flex flex-col gap-1 p-4 overflow-y-auto flex-grow">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? 'bg-brand-50 text-brand-600 dark:bg-brand-950/30 dark:text-brand-400'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100'
                }`
              }
            >
              <item.icon size={18} />
              {item.label}
            </NavLink>
          ))}
          
          {userInfo && (
            <button
              type="button"
              onClick={handleLogout}
              className="mt-3 flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/20 transition"
            >
              <FiLogOut size={18} />
              Log out
            </button>
          )}
        </nav>

        <div className="mt-auto border-t border-slate-200 px-4 py-5 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
          <p className="font-semibold text-slate-900 dark:text-slate-200">RentHub</p>
          <p className="mt-1 text-xs">Premium gear, delivered with confidence.</p>
        </div>
      </aside>
    </div>
  )
}
