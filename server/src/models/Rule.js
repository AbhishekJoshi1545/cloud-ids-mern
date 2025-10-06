import mongoose from 'mongoose'

const ruleSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  type: { type: String, enum: ['brute_force','ip_rate_limit','custom'], default: 'brute_force' },
  windowSeconds: { type: Number, default: 300 },
  threshold: { type: Number, default: 5 },
  enabled: { type: Boolean, default: true },
}, { timestamps: true })

export const Rule = mongoose.model('Rule', ruleSchema)
