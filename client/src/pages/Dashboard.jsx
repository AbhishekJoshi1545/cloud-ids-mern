import ChartPanel from '../components/ChartPanel'

export default function Dashboard() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <ChartPanel />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold mb-2">Recent Activity</h2>
          <ul className="text-sm text-gray-600 list-disc ml-5">
            <li>System initialized</li>
            <li>Awaiting real-time data...</li>
          </ul>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold mb-2">Summary</h2>
          <p className="text-sm text-gray-600">No alerts in the last hour.</p>
        </div>
      </div>
    </div>
  )
}
