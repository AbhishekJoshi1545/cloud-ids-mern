import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { z } from 'zod'
import { User } from '../models/User.js'
import { env } from '../config/env.js'

const router = express.Router()

const RegisterSchema = z.object({ name: z.string().min(1), email: z.string().email(), password: z.string().min(6) })
const LoginSchema = z.object({ email: z.string().email(), password: z.string().min(6) })

router.post('/register', async (req, res) => {
  const parsed = RegisterSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ message: 'Invalid payload' })
  const { name, email, password } = parsed.data
  const exists = await User.findOne({ email })
  if (exists) return res.status(409).json({ message: 'Email already registered' })
  const passwordHash = await bcrypt.hash(password, 10)
  const user = await User.create({ name, email, passwordHash })
  return res.json({ id: user._id, name: user.name, email: user.email })
})

router.post('/login', async (req, res) => {
  const parsed = LoginSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ message: 'Invalid payload' })
  const { email, password } = parsed.data
  const user = await User.findOne({ email })
  if (!user) {
    req.emit?.('ids-login-failed')
    return res.status(401).json({ message: 'Invalid credentials' })
  }
  const ok = await bcrypt.compare(password, user.passwordHash)
  if (!ok) {
    req.emit?.('ids-login-failed')
    return res.status(401).json({ message: 'Invalid credentials' })
  }
  const token = jwt.sign({ sub: user._id, email: user.email }, env.jwtSecret, { expiresIn: '1d' })
  return res.json({ token, user: { id: user._id, name: user.name, email: user.email } })
})

export default router
