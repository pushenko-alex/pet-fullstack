const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const connectDb = require('./config/db')
const productRoutes = require('./routes/productRoutes')

dotenv.config()
connectDb()

const app = express()

app.use(
  cors({
    origin: process.env.CLIENT_URL || '*'
  })
)
app.use(express.json())

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api/products', productRoutes)

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`)
})
