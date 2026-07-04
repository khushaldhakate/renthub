import express from 'express'
import {
  getUsers,
  getUserById,
  createUser,
  authUser,
  getUserProfile,
  updateUser,
  deleteUser,
} from '../controllers/userController.js'
import { protect, authorize } from '../middleware/authMiddleware.js'

const router = express.Router()

router.post('/register', createUser)
router.post('/login', authUser)
router.get('/profile', protect, getUserProfile)
router.route('/').get(protect, authorize('admin'), getUsers)
router.route('/:id').get(protect, authorize('admin'), getUserById).put(protect, updateUser).delete(protect, authorize('admin'), deleteUser)

export default router
