import { useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Provider, useSelector } from 'react-redux'
import { Toaster } from 'react-hot-toast'
import store from './redux/store'
import Layout from './layouts/Layout'
import HomePage from './pages/HomePage'
import ListingsPage from './pages/ListingsPage'
import DetailsPage from './pages/DetailsPage'
import BookingPage from './pages/BookingPage'
import MyBookingsPage from './pages/MyBookingsPage'
import BookingHistoryPage from './pages/BookingHistoryPage'
import MyEquipmentPage from './pages/MyEquipmentPage'
import AddEquipmentPage from './pages/AddEquipmentPage'
import EditEquipmentPage from './pages/EditEquipmentPage'
import ViewReviewsPage from './pages/ViewReviewsPage'
import WriteReviewPage from './pages/WriteReviewPage'
import WishlistPage from './pages/WishlistPage'
import ComparePage from './pages/ComparePage'
import CategoriesPage from './pages/CategoriesPage'
import MyRentalsPage from './pages/MyRentalsPage'
import CustomerDashboard from './pages/CustomerDashboard'
import OwnerDashboard from './pages/OwnerDashboard'
import AdminDashboard from './pages/AdminDashboard'
import ProfilePage from './pages/ProfilePage'
import NotificationsPage from './pages/NotificationsPage'
import ReviewsPage from './pages/ReviewsPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import NotFoundPage from './pages/NotFoundPage'
import RequireAuth from './components/RequireAuth'
import './styles/theme.css'

function AppRoutes() {
  const darkMode = useSelector((state) => state.ui.darkMode)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  return (
    <AnimatePresence mode="wait">
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={
              <RequireAuth>
                <HomePage />
              </RequireAuth>
            } />
            <Route path="/listings" element={
              <RequireAuth>
                <ListingsPage />
              </RequireAuth>
            } />
            <Route path="/products" element={
              <RequireAuth>
                <ListingsPage />
              </RequireAuth>
            } />
            <Route path="/categories" element={
              <RequireAuth>
                <CategoriesPage />
              </RequireAuth>
            } />
            <Route path="/booking" element={
              <RequireAuth>
                <BookingPage />
              </RequireAuth>
            } />
            <Route
              path="/my-bookings"
              element={
                <RequireAuth>
                  <MyBookingsPage />
                </RequireAuth>
              }
            />
            <Route
              path="/booking-history"
              element={
                <RequireAuth>
                  <BookingHistoryPage />
                </RequireAuth>
              }
            />
            <Route
              path="/my-equipment"
              element={
                <RequireAuth>
                  <MyEquipmentPage />
                </RequireAuth>
              }
            />
            <Route
              path="/equipment/add"
              element={
                <RequireAuth allowedRoles={[ 'owner', 'admin' ]}>
                  <AddEquipmentPage />
                </RequireAuth>
              }
            />
            <Route
              path="/equipment/edit/:id"
              element={
                <RequireAuth allowedRoles={[ 'owner', 'admin' ]}>
                  <EditEquipmentPage />
                </RequireAuth>
              }
            />
            <Route path="/reviews/view" element={
              <RequireAuth>
                <ViewReviewsPage />
              </RequireAuth>
            } />
            <Route path="/reviews/write" element={
              <RequireAuth>
                <WriteReviewPage />
              </RequireAuth>
            } />
            <Route path="/details/:slug" element={
              <RequireAuth>
                <DetailsPage />
              </RequireAuth>
            } />
            <Route path="/wishlist" element={
              <RequireAuth>
                <WishlistPage />
              </RequireAuth>
            } />
            <Route path="/compare" element={
              <RequireAuth>
                <ComparePage />
              </RequireAuth>
            } />
            <Route
              path="/dashboard/customer"
              element={
                <RequireAuth allowedRoles={[ 'customer' ]}>
                  <CustomerDashboard />
                </RequireAuth>
              }
            />
            <Route
              path="/dashboard/owner"
              element={
                <RequireAuth allowedRoles={[ 'owner' ]}>
                  <OwnerDashboard />
                </RequireAuth>
              }
            />
            <Route
              path="/dashboard/admin"
              element={
                <RequireAuth allowedRoles={[ 'admin' ]}>
                  <AdminDashboard />
                </RequireAuth>
              }
            />
            <Route
              path="/profile"
              element={
                <RequireAuth>
                  <ProfilePage />
                </RequireAuth>
              }
            />
            <Route
              path="/notifications"
              element={
                <RequireAuth>
                  <NotificationsPage />
                </RequireAuth>
              }
            />
            <Route path="/reviews" element={
              <RequireAuth>
                <ReviewsPage />
              </RequireAuth>
            } />
            <Route path="/about" element={
              <RequireAuth>
                <AboutPage />
              </RequireAuth>
            } />
            <Route path="/contact" element={
              <RequireAuth>
                <ContactPage />
              </RequireAuth>
            } />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/404" element={<NotFoundPage />} />
            <Route path="*" element={<Navigate to="/404" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AnimatePresence>
  )
}

function App() {
  return (
    <Provider store={store}>
      <AppRoutes />
      <Toaster position="top-right" />
    </Provider>
  )
}

export default App
