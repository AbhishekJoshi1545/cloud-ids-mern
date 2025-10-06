import express from 'express'
import { Log } from '../models/Log.js'
import { requireAuth } from '../middleware/auth.js'

const router = express.Router()

router.get('/', requireAuth, async (req, res) => {
  const limit = Math.min(parseInt(req.query.limit || '50', 10), 100)
  const items = await Log.find({}).sort({ createdAt: -1 }).limit(limit)
  res.json({ items })
})

router.post('/', requireAuth, async (req, res) => {
  const log = await Log.create(req.body)
  res.json(log)
})

export default router
