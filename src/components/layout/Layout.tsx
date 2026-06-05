import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation()

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-[var(--color-border-light)]">
        <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 no-underline">
            <span className="text-2xl" role="img" aria-label="warning">⚠️</span>
            <h1
              className="text-lg font-bold tracking-tight"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--color-primary)' }}
            >
              公司避雷指南
            </h1>
          </Link>

          <nav className="flex items-center gap-1">
            <NavLink to="/" label="广场" active={location.pathname === '/'} icon="house" />
            <NavLink to="/report" label="填报" active={location.pathname === '/report'} icon="plus" />
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-6">
        {children}
      </main>

      {/* Footer */}
      <footer className="text-center py-6 text-xs" style={{ color: 'var(--color-text-muted)' }}>
        <p>打工人的安全灯塔 · 信息由社区用户提供，仅供参考</p>
      </footer>
    </div>
  )
}

function NavLink({ to, label, active, icon }: { to: string; label: string; active: boolean; icon: string }) {
  return (
    <Link
      to={to}
      className="px-3 py-1.5 rounded-lg text-sm font-medium no-underline transition-all duration-150"
      style={{
        background: active ? 'var(--color-primary-light)' : 'transparent',
        color: active ? 'var(--color-primary)' : 'var(--color-text-secondary)',
      }}
    >
      <span className="mr-1">{icon === 'house' ? '🏠' : '✏️'}</span>
      {label}
    </Link>
  )
}
