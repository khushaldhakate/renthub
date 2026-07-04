import bcrypt from 'bcryptjs'
import generateToken from '../utils/generateToken.js'
import User from '../models/User.js'

export const getUsers = async (req, res, next) => {
  try {
    const users = await User.find({}).select('-password')
    res.json(users)
  } catch (error) {
    next(error)
  }
}

export const getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password')
    if (user) {
      res.json(user)
    } else {
      res.status(404)
      throw new Error('User not found')
    }
  } catch (error) {
    next(error)
  }
}

export const createUser = async (req, res, next) => {
  try {
    const { name, email, password, role, location, phone } = req.body

    if (!name || !email || !password) {
      res.status(400)
      throw new Error('Name, email and password are required')
    }

    const userExists = await User.findOne({ email })
    if (userExists) {
      res.status(400)
      throw new Error('User already exists')
    }

    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)

    const user = new User({
      name,
      email,
      password: hashedPassword,
      role: role || 'customer',
      location,
      phone,
      memberSince: new Date().toISOString().slice(0, 10),
    })

    const created = await user.save()
    res.status(201).json({
      _id: created._id,
      name: created.name,
      email: created.email,
      role: created.role,
      location: created.location,
      phone: created.phone,
      verified: created.verified,
      memberSince: created.memberSince,
      token: generateToken(created._id),
    })
  } catch (error) {
    next(error)
  }
}

export const authUser = async (req, res, next) => {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ email })

    if (user && (await bcrypt.compare(password, user.password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        location: user.location,
        phone: user.phone,
        verified: user.verified,
        memberSince: user.memberSince,
        token: generateToken(user._id),
      })
    } else {
      res.status(401)
      throw new Error('Invalid email or password')
    }
  } catch (error) {
    next(error)
  }
}

export const getUserProfile = async (req, res, next) => {
  try {
    if (!req.user) {
      res.status(401)
      throw new Error('Not authorized')
    }

    res.json({
      _id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
      location: req.user.location,
      phone: req.user.phone,
      verified: req.user.verified,
      memberSince: req.user.memberSince,
      createdAt: req.user.createdAt,
      updatedAt: req.user.updatedAt,
    })
  } catch (error) {
    next(error)
  }
}

export const updateUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id)
    if (!user) {
      res.status(404)
      throw new Error('User not found')
    }

    if (req.body.password) {
      const salt = await bcrypt.genSalt(10)
      req.body.password = await bcrypt.hash(req.body.password, salt)
    }

    Object.assign(user, req.body)
    const updated = await user.save()
    res.json({
      _id: updated._id,
      name: updated.name,
      email: updated.email,
      role: updated.role,
      location: updated.location,
      phone: updated.phone,
      verified: updated.verified,
      memberSince: updated.memberSince,
      createdAt: updated.createdAt,
      updatedAt: updated.updatedAt,
    })
  } catch (error) {
    next(error)
  }
}

export const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id)
    if (!user) {
      res.status(404)
      throw new Error('User not found')
    }
    await user.remove()
    res.json({ message: 'User removed' })
  } catch (error) {
    next(error)
  }
}
