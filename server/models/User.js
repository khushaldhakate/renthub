import mongoose from 'mongoose'

const userSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['customer', 'owner', 'admin'], default: 'customer' },
    location: { type: String },
    phone: { type: String },
    verified: { type: Boolean, default: false },
    memberSince: { type: String },
  },
  {
    timestamps: true,
  }
)

const User = mongoose.model('User', userSchema)
export default User
