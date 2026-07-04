import express from 'express'
import {
  getEquipment,
  getEquipmentBySlug,
  createEquipment,
  updateEquipment,
  deleteEquipment,
} from '../controllers/equipmentController.js'
import { protect, authorize } from '../middleware/authMiddleware.js'

const router = express.Router()

router.route('/').get(getEquipment).post(protect, authorize('owner', 'admin'), createEquipment)
router.route('/:slug').get(getEquipmentBySlug).put(protect, authorize('owner', 'admin'), updateEquipment).delete(protect, authorize('owner', 'admin'), deleteEquipment)

export default router
