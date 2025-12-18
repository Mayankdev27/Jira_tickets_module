import db from '../config/db.js'
import bcrypt from 'bcrypt'
import {generateToken} from '../utils/generateToken.js'

export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body

    const hashedPassword = await bcrypt.hash(password, 10)

    await db.query(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      [name, email, hashedPassword, role || 'user']
    )

    res.status(201).json({ message: 'User registered successfully' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}



export const login = async (req, res) => {
const { email, password } = req.body


const [rows] = await db.query(
'SELECT * FROM users WHERE email = ?',
[email]
)


if (rows.length === 0) {
return res.status(400).json({ message: 'Invalid credentials' })
}


const user = rows[0]
const isMatch = await bcrypt.compare(password, user.password)


if (!isMatch) {
return res.status(400).json({ message: 'Invalid credentials' })
}


const token = generateToken(user)


res.json({ token })
}