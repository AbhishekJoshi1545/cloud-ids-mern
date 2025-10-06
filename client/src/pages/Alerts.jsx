import { useEffect, useState } from 'react'
import { io } from 'socket.io-client'
import { apiClient } from '../api/client'
import AlertsList from '../components/AlertsList'

export default function Alerts() {
  const [alerts, setAlerts] = useState([])

  useEffect(() => {
    let active = true
    async function fetchAlerts() {
      try {
        const { data } = await apiClient.get('/logs?limit=25')
        if (active) setAlerts(data.items || [])
      } catch (e) {
        // ignore for scaffold
      }
    }
    fetchAlerts()
    const url = import.meta.env.VITE_API_URL?.replace('/api','') || ''
    const socket = io(url, { withCredentials: true, autoConnect: true })
    socket.on('connect', () => {})
    socket.on('alert', (payload) => {
      setAlerts((prev) => [payload, ...prev].slice(0, 50))
    })
    return () => { active = false; socket.close() }
  }, [])

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Alerts</h1>
      <AlertsList alerts={alerts} />
    </div>
  )
}
