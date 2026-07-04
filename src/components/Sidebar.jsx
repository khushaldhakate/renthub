import { NavLink, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { FiX, FiHome, FiShoppingBag, FiUsers, FiBarChart2, FiHeart, FiBell, FiGrid, FiClock, FiStar, FiLogIn, FiLogOut } from 'react-icons/fi'
import { logout } from '../redux/authSlice'

const baseItems = [
  { label: 'Home', to: '/', icon: FiHome },
  { label: 'Listings', to: '/listings', icon: FiShoppingBag },
  { label: 'Categories', to: '/categories', icon: FiGrid },
  { label: 'Reviews', to: '/reviews/view', icon: FiStar },
  { label: 'About', to: '/about', icon: FiUsers },
  { label: 'Contact', to: '/contact', icon: FiBell },
]

export default function Sidebar({ open, onClose }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const userInfo = useSelector((state) => state.auth.userInfo)

  const items = [...baseItems]

  if (userInfo) {
    items.push(
      { label: 'My Bookings', to: '/my-bookings', icon: FiClock },
      { label: 'My Equipment', to: '/my-equipment', icon: FiHeart },
      { label: 'Booking history', to: '/booking-history', icon: FiClock },
      { label: 'Notifications', to: '/notifications', icon: FiBell }
    )

    if (userInfo.role === 'owner' || userInfo.role === 'admin') {
      items.push({ label: 'Owner dashboard', to: '/dashboard/owner', icon: FiUsers })
    }
    if (userInfo.role === 'customer') {
      items.push({ label: 'Customer dashboard', to: '/dashboard/customer', icon: FiUsers })
    }
    if (userInfo.role === 'admin') {
      items.push({ label: 'Admin dashboard', to: '/dashboard/admin', icon: FiBarChart2 })
    }
  } else {
    items.push({ label: 'Log in', to: '/login', icon: FiLogIn })
    items.push({ label: 'Register', to: '/register', icon: FiUsers })
  }

  const handleLogout = () => {
    dispatch(logout())
    onClose()
    navigate('/login')
  }

  return (
    <div className={`fixed inset-0 z-50 transition ${open ? 'visible' : 'invisible'} xl:hidden`}>
      <div className={`absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity ${open ? 'opacity-100' : 'opacity-0'}`} onClick={onClose} />
      <aside className={`absolute right-0 top-0 h-full w-[280px] bg-white shadow-soft dark:bg-slate-950 ${open ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-300`}>
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-4 dark:border-slate-800">
          <div>
            <p className="text-lg font-semibold text-slate-900 dark:text-slate-100">Menu</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">Navigate RentHub</p>
          </div>
          <button className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 text-slate-700 transition hover:border-slate-300 dark:border-slate-800 dark:text-slate-200" onClick={onClose}>
            <FiX size={20} />
          </button>
        </div>
        <nav className="flex flex-col gap-1 p-4">
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-medium transition ${
                  isActive ? 'bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-100' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100'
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
              className="mt-3 flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
            >
              <FiLogOut size={18} />
              Log out
            </button>
          )}
        </nav>
        <div className="mt-auto border-t border-slate-200 px-4 py-4 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
          <p>RentHub</p>
          <p className="mt-2">Premium equipment, delivered with confidence.</p>
        </div>
      </aside>
    </div>
  )
}
