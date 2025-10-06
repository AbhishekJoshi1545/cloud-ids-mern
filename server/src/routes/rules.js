import express from 'express'
import { Rule } from '../models/Rule.js'
import { requireAuth } from '../middleware/auth.js'

const router = express.Router()

router.get('/', requireAuth, async (req, res) => {
  const items = await Rule.find({}).sort({ createdAt: -1 })
  res.json({ items })
})

router.post('/', requireAuth, async (req, res) => {
  const rule = await Rule.create(req.body)
  res.json(rule)
})

router.put('/:id', requireAuth, async (req, res) => {
  const updated = await Rule.findByIdAndUpdate(req.params.id, req.body, { new: true })
  res.json(updated)
})

router.delete('/:id', requireAuth, async (req, res) => {
  await Rule.findByIdAndDelete(req.params.id)
  res.json({ ok: true })
})

export default router
