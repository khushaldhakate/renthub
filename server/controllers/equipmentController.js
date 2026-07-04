import Equipment from '../models/Equipment.js'

export const getEquipment = async (req, res, next) => {
  try {
    const items = await Equipment.find({})
    res.json(items)
  } catch (error) {
    next(error)
  }
}

export const getEquipmentBySlug = async (req, res, next) => {
  try {
    const item = await Equipment.findOne({ slug: req.params.slug })
    if (item) {
      res.json(item)
    } else {
      res.status(404)
      throw new Error('Equipment not found')
    }
  } catch (error) {
    next(error)
  }
}

export const createEquipment = async (req, res, next) => {
  try {
    const equipment = new Equipment({
      ...req.body,
      ownerId: req.user._id,
    })
    const created = await equipment.save()
    res.status(201).json(created)
  } catch (error) {
    next(error)
  }
}

export const updateEquipment = async (req, res, next) => {
  try {
    const item = await Equipment.findOne({ slug: req.params.slug })
    if (!item) {
      res.status(404)
      throw new Error('Equipment not found')
    }

    if (item.ownerId && item.ownerId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      res.status(403)
      throw new Error('Forbidden: you can only update your own equipment')
    }

    Object.assign(item, req.body)
    const updated = await item.save()
    res.json(updated)
  } catch (error) {
    next(error)
  }
}

export const deleteEquipment = async (req, res, next) => {
  try {
    const item = await Equipment.findOne({ slug: req.params.slug })
    if (!item) {
      res.status(404)
      throw new Error('Equipment not found')
    }

    if (item.ownerId && item.ownerId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      res.status(403)
      throw new Error('Forbidden: you can only delete your own equipment')
    }

    await item.remove()
    res.json({ message: 'Equipment removed' })
  } catch (error) {
    next(error)
  }
}

