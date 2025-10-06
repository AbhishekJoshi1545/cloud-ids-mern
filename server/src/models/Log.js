import mongoose from 'mongoose'

const logSchema = new mongoose.Schema({
  timestamp: { type: Date, default: Date.now },
  ip: { type: String, required: true },
  type: { type: String, required: true },
  severity: { type: String, enum: ['info','low','medium','high','critical'], default: 'info' },
  meta: { type: Object },
}, { timestamps: true })

export const Log = mongoose.model('Log', logSchema)
