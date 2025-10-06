import { Server } from 'socket.io'

let ioInstance = null

export function initSocket(server, corsOrigin) {
  ioInstance = new Server(server, {
    cors: { origin: corsOrigin === '*' ? true : corsOrigin, credentials: true },
  })
  return ioInstance
}

export function getIO() {
  if (!ioInstance) throw new Error('Socket.io not initialized')
  return ioInstance
}
