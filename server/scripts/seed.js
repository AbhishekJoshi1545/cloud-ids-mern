import mongoose from 'mongoose'
import { env } from '../src/config/env.js'
import { Rule } from '../src/models/Rule.js'
import { Log } from '../src/models/Log.js'

async function seed() {
  await mongoose.connect(env.mongoUri)
  await Rule.deleteMany({})
  await Log.deleteMany({})
  await Rule.create([
    { name: 'Brute Force Login', description: 'Detect repeated failed logins', type: 'brute_force', windowSeconds: 300, threshold: 5, enabled: true },
    { name: 'IP Rate Limit', description: 'High request rate from single IP', type: 'ip_rate_limit', windowSeconds: 60, threshold: 100, enabled: true },
  ])
  await Log.create([
    { ip: '192.168.1.10', type: 'scan', severity: 'low', meta: { notes: 'Port scan detected' } },
    { ip: '10.0.0.5', type: 'brute_force', severity: 'high', meta: { attempts: 6 } },
  ])
  console.log('Seeded rules and logs')
  await mongoose.disconnect()
}

seed().catch((e) => { console.error(e); process.exit(1) })
