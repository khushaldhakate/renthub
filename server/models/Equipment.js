import mongoose from 'mongoose'

const equipmentSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    category: { type: String, required: true },
    brand: { type: String, required: true },
    description: { type: String, required: true },
    pricePerDay: { type: Number, required: true },
    pricePerWeek: { type: Number, required: true },
    deposit: { type: Number, required: true },
    rating: { type: Number, required: true, default: 0 },
    reviewCount: { type: Number, required: true, default: 0 },
    location: { type: String, required: true },
    isAvailable: { type: Boolean, default: true },
    isFeatured: { type: Boolean, default: false },
    features: [{ type: String }],
    specifications: { type: Map, of: String },
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  {
    timestamps: true,
  }
)

const Equipment = mongoose.model('Equipment', equipmentSchema)
export default Equipment
