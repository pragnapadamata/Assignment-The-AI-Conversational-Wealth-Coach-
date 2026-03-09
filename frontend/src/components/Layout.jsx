import { Link, useLocation } from 'react-router-dom'

const navItems = [
  { path: '/onboarding', label: 'Onboarding' },
  { path: '/mentor', label: 'Chat Mentor' },
  { path: '/dashboard', label: 'Investment Growth' },
]

export default function Layout({ children }) {
  const location = useLocation()

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-fintech-orange-500 to-fintech-orange-600 flex items-center justify-center">
                <span className="text-white text-xl font-bold">₹</span>
              </div>
              <span className="font-semibold text-slate-800 text-lg">
                AI Wealth Coach
              </span>
            </Link>
            <nav className="flex gap-2">
              {navItems.map(({ path, label }) => (
                <Link
                  key={path}
                  to={path}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === path
                      ? 'bg-fintech-orange-100 text-fintech-orange-700'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-8">
        {children}
      </main>

      <footer className="py-4 text-center text-sm text-slate-500 border-t border-slate-200">
        For educational purposes only. Not financial advice.
      </footer>
    </div>
  )
}
