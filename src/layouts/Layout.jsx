import { useDispatch, useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Sidebar from '../components/Sidebar'
import { closeSidebar } from '../redux/uiSlice'

export default function Layout({ children }) {
  const sidebarOpen = useSelector((state) => state.ui.sidebarOpen)
  const dispatch = useDispatch()

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Navbar />
      <Sidebar open={sidebarOpen} onClose={() => dispatch(closeSidebar())} />
      <main className="pt-24 px-4 md:px-6 lg:px-8">
        <motion.div
          key="page-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.25 }}
          className="max-w-[1400px] mx-auto"
        >
          {children}
        </motion.div>
      </main>
      <Footer />
    </div>
  )
}
