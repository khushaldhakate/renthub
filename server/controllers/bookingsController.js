import Booking from '../models/Booking.js'
import Equipment from '../models/Equipment.js'

export const getBookings = async (req, res, next) => {
  try {
    const query = {}

    if (req.user.role === 'customer') {
      query.user = req.user._id
    } else if (req.user.role === 'owner') {
      const ownerEquipment = await Equipment.find({ ownerId: req.user._id }).select('_id')
      query.equipment = { $in: ownerEquipment.map((item) => item._id) }
    }

    const bookings = await Booking.find(query).populate('equipment user')
    res.json(bookings)
  } catch (error) {
    next(error)
  }
}

export const getBookingById = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('equipment user')
    if (!booking) {
      res.status(404)
      throw new Error('Booking not found')
    }

    if (req.user.role === 'customer' && booking.user._id.toString() !== req.user._id.toString()) {
      res.status(403)
      throw new Error('Forbidden: access denied')
    }

    if (req.user.role === 'owner') {
      const equipment = await Equipment.findById(booking.equipment._id)
      if (!equipment || equipment.ownerId.toString() !== req.user._id.toString()) {
        res.status(403)
        throw new Error('Forbidden: access denied')
      }
    }

    res.json(booking)
  } catch (error) {
    next(error)
  }
}

export const createBooking = async (req, res, next) => {
  try {
    const booking = new Booking({
      ...req.body,
      user: req.user._id,
    })
    const created = await booking.save()
    res.status(201).json(created)
  } catch (error) {
    next(error)
  }
}

export const updateBookingStatus = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id)
    if (!booking) {
      res.status(404)
      throw new Error('Booking not found')
    }
    booking.status = req.body.status || booking.status
    const updated = await booking.save()
    res.json(updated)
  } catch (error) {
    next(error)
  }
}

export const deleteBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id)
    if (!booking) {
      res.status(404)
      throw new Error('Booking not found')
    }
    await booking.remove()
    res.json({ message: 'Booking removed' })
  } catch (error) {
    next(error)
  }
}
