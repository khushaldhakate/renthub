import express from 'express'
import {
  getBookings,
  getBookingById,
  createBooking,
  updateBookingStatus,
  deleteBooking,
} from '../controllers/bookingsController.js'
import { protect, authorize } from '../middleware/authMiddleware.js'

const router = express.Router()

router.route('/').get(protect, getBookings).post(protect, authorize('customer', 'admin'), createBooking)
router.route('/:id').get(protect, getBookingById).put(protect, authorize('owner', 'admin'), updateBookingStatus).delete(protect, authorize('admin'), deleteBooking)

export default router
