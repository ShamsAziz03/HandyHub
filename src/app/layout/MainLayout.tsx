import { Link, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../../features/auth'

export function MainLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <Link to="/" className="text-xl font-bold text-indigo-600">
            HandyHub
          </Link>
          <nav className="flex items-center gap-4 text-sm font-medium text-slate-600">
            {user ? (
              <>
                {user.role === 'customer' ? (
                  <Link to="/customer" className="hover:text-slate-900">
                    Find &amp; Book
                  </Link>
                ) : (
                  <Link to="/provider" className="hover:text-slate-900">
                    Provider Dashboard
                  </Link>
                )}
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                  {user.name} ({user.role})
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-lg border border-slate-300 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  Switch / Logout
                </button>
              </>
            ) : (
              <Link to="/login" className="hover:text-slate-900">
                Login
              </Link>
            )}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}
