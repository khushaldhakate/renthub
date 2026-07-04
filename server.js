import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'
import connectDB from './server/config/db.js'
import equipmentRoutes from './server/routes/equipmentRoutes.js'
import bookingRoutes from './server/routes/bookingsRoutes.js'
import userRoutes from './server/routes/userRoutes.js'
import { notFound, errorHandler } from './server/middleware/errorMiddleware.js'

dotenv.config()
connectDB()

const app = express()
app.use(cors())
app.use(express.json())

app.get('/api/ping', (req, res) => {
  res.json({ status: 'ok', message: 'RentHub backend is ready' })
})

app.use('/api/equipment', equipmentRoutes)
app.use('/api/bookings', bookingRoutes)
app.use('/api/users', userRoutes)

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'dist')))
  app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'dist', 'index.html')))
}

app.use(notFound)
app.use(errorHandler)

const PORT = parseInt(process.env.PORT, 10) || 5001
app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`)
})
