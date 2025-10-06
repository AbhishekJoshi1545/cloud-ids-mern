import { Link, useNavigate } from 'react-router-dom'

export default function Navbar() {
  const navigate = useNavigate()
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null

  function handleLogout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/dashboard" className="text-lg font-semibold">IDS Dashboard</Link>
        <nav className="flex gap-4 items-center">
          <Link className="hover:text-blue-600" to="/dashboard">Dashboard</Link>
          <Link className="hover:text-blue-600" to="/alerts">Alerts</Link>
          <Link className="hover:text-blue-600" to="/settings">Settings</Link>
          {token ? (
            <button onClick={handleLogout} className="ml-2 rounded bg-gray-800 text-white px-3 py-1 text-sm">Logout</button>
          ) : (
            <Link to="/login" className="ml-2 rounded bg-blue-600 text-white px-3 py-1 text-sm">Login</Link>
          )}
        </nav>
      </div>
    </header>
  )
}
