import dotenv from 'dotenv'
dotenv.config()   // 👈 SABSE PEHLE

import app from './src/app.js'

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log('DB_USER:', process.env.DB_USER)
  console.log('DB_PASSWORD:', process.env.DB_PASSWORD)
  console.log(`Server running on port ${PORT}`)
})
