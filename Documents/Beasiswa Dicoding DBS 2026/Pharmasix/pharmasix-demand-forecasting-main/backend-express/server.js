import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import connectDB from './config/db.js'
import authRoutes from './routes/authRoutes.js'
import stockRoutes from './routes/stockRoutes.js'

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/stock', stockRoutes)

app.get('/', (req, res) => {
  res.send('API running...')
})

app.listen(5000, () => {
  console.log('Server running on port 5000')
})