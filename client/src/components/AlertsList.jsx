export default function AlertsList({ alerts = [] }) {
  if (alerts.length === 0) {
    return <div className="bg-white p-4 rounded shadow text-sm text-gray-600">No alerts yet.</div>
  }
  return (
    <ul className="bg-white p-4 rounded shadow divide-y">
      {alerts.map((a) => (
        <li key={a._id} className="py-2">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">{a.type}</p>
              <p className="text-xs text-gray-500">{a.ip} — {new Date(a.timestamp).toLocaleString()}</p>
            </div>
            <span className="text-xs rounded bg-red-100 text-red-700 px-2 py-1">{a.severity || 'info'}</span>
          </div>
        </li>
      ))}
    </ul>
  )
}
