import { Log } from '../models/Log.js'
import { Rule } from '../models/Rule.js'
import { getIO } from '../utils/socket.js'

const failedLoginAttempts = new Map()

export async function detectionMiddleware(req, res, next) {
  try {
    const rules = await Rule.find({ enabled: true }).lean()
    const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket.remoteAddress || 'unknown'

    if (req.path === '/api/auth/login' && req.method === 'POST') {
      const now = Date.now()
      const attempts = failedLoginAttempts.get(ip) || []
      const windowMs = (rules.find(r => r.type === 'brute_force')?.windowSeconds || 300) * 1000
      const threshold = rules.find(r => r.type === 'brute_force')?.threshold || 5
      const cutoff = now - windowMs
      const recent = attempts.filter(ts => ts > cutoff)
      failedLoginAttempts.set(ip, recent)
      req.on('ids-login-failed', async () => {
        const updated = [...(failedLoginAttempts.get(ip) || []), Date.now()]
        failedLoginAttempts.set(ip, updated)
        if (updated.length >= threshold) {
          const log = await Log.create({ ip, type: 'brute_force', severity: 'high', meta: { attempts: updated.length } })
          try { getIO().emit('alert', log) } catch {}
        }
      })
    }
  } catch {}
  next()
}
