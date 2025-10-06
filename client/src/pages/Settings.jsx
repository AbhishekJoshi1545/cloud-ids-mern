import { useEffect, useState } from 'react'
import { apiClient } from '../api/client'

export default function Settings() {
  const [rules, setRules] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({ name: '', description: '', type: 'brute_force', windowSeconds: 300, threshold: 5, enabled: true })

  useEffect(() => {
    async function load() {
      try {
        const { data } = await apiClient.get('/rules')
        setRules(data.items || [])
      } catch (e) {
        // ignore for scaffold
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  async function createRule(e) {
    e.preventDefault()
    const { data } = await apiClient.post('/rules', form)
    setRules((prev) => [data, ...prev])
    setForm({ name: '', description: '', type: 'brute_force', windowSeconds: 300, threshold: 5, enabled: true })
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Settings</h1>
      {loading ? <p>Loading...</p> : (
        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold mb-2">IDS Rules</h2>
          <form onSubmit={createRule} className="grid grid-cols-1 md:grid-cols-6 gap-2 mb-4">
            <input className="border rounded px-2 py-1 md:col-span-2" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <input className="border rounded px-2 py-1 md:col-span-2" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            <select className="border rounded px-2 py-1" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              <option value="brute_force">Brute Force</option>
              <option value="ip_rate_limit">IP Rate Limit</option>
              <option value="custom">Custom</option>
            </select>
            <div className="flex gap-2 md:col-span-6">
              <input type="number" className="border rounded px-2 py-1 w-40" placeholder="Window (s)" value={form.windowSeconds} onChange={(e) => setForm({ ...form, windowSeconds: Number(e.target.value) })} />
              <input type="number" className="border rounded px-2 py-1 w-40" placeholder="Threshold" value={form.threshold} onChange={(e) => setForm({ ...form, threshold: Number(e.target.value) })} />
              <label className="inline-flex items-center gap-2 text-sm"><input type="checkbox" checked={form.enabled} onChange={(e) => setForm({ ...form, enabled: e.target.checked })} /> Enabled</label>
              <button className="ml-auto bg-blue-600 text-white px-3 py-1 rounded">Add Rule</button>
            </div>
          </form>
          <ul className="divide-y">
            {rules.map((r) => (
              <li key={r._id} className="py-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{r.name}</p>
                    <p className="text-xs text-gray-500">{r.description}</p>
                  </div>
                  <span className="text-xs px-2 py-1 rounded bg-gray-100">threshold: {r.threshold}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
