import express from 'express'
import http from 'http'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import mongoose from 'mongoose'
import { env } from './config/env.js'
import path from 'path'
import { fileURLToPath } from 'url'
import authRouter from './routes/auth.js'
import logsRouter from './routes/logs.js'
import rulesRouter from './routes/rules.js'
import { initSocket } from './utils/socket.js'
import { detectionMiddleware } from './middleware/detection.js'

const app = express()
const server = http.createServer(app)

app.use(cors({ origin: env.corsOrigin === '*' ? true : env.corsOrigin, credentials: true }))
app.use(express.json())
app.use(cookieParser())
app.use(detectionMiddleware)

app.use('/api/auth', authRouter)
app.use('/api/logs', logsRouter)
app.use('/api/rules', rulesRouter)

app.get('/api/health', (_req, res) => res.json({ ok: true }))

initSocket(server, env.corsOrigin)

mongoose.connect(env.mongoUri).then(() => {
  if (process.env.NODE_ENV === 'production') {
    const __filename = fileURLToPath(import.meta.url)
    const __dirname = path.dirname(__filename)
    const clientDist = path.join(__dirname, '../../client-dist')
    app.use(express.static(clientDist))
    app.get('*', (_req, res) => {
      res.sendFile(path.join(clientDist, 'index.html'))
    })
  }
  server.listen(env.port, () => {
    console.log(`Server listening on :${env.port}`)
  })
}).catch((err) => {
  console.error('Mongo connection error', err)
  process.exit(1)
})
