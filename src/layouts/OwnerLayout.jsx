import { useDispatch, useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import OwnerNavbar from '../components/OwnerNavbar'
import OwnerSidebar from '../components/OwnerSidebar'
import Footer from '../components/Footer'
import { closeSidebar } from '../redux/uiSlice'

export default function OwnerLayout({ children }) {
  const sidebarOpen = useSelector((state) => state.ui.sidebarOpen)
  const dispatch = useDispatch()

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      <OwnerNavbar />
      <OwnerSidebar open={sidebarOpen} onClose={() => dispatch(closeSidebar())} />
      <main className="flex-grow pt-24 px-4 md:px-6 lg:px-8 pb-12">
        <motion.div
          key="owner-content"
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
