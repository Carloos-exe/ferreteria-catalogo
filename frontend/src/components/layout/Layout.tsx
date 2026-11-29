import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { LogOut, Layout as LayoutIcon, Menu, X } from 'lucide-react'

export function Layout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  const { logout, isAuthenticated } = useAuth()
  const location = useLocation()

  const navLinks = [
    { to: '/', label: 'Inicio' },
    { to: '/productos', label: 'Productos' },
    { to: '/nosotros', label: 'Nosotros' },
    { to: '/registrarse', label: 'Registrarse' },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="sticky top-0 z-50 bg-[#092327]/95 backdrop-blur border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <span className="text-xl font-bold text-white tracking-tight">Scaleh</span>
              <span className="text-sm font-medium text-gray-400">Ferretería</span>
            </Link>

            <div className="hidden md:flex items-center gap-6 text-sm">
              {navLinks.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition ${
                    location.pathname === l.to
                      ? 'bg-white/10 text-white'
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {l.label}
                </Link>
              ))}
              {isAuthenticated ? (
                <>
                  <Link
                    to="/admin"
                    className="px-3 py-2 rounded-md text-sm font-medium text-white bg-white/10 hover:bg-white/20"
                  >
                    <LayoutIcon className="mr-2 h-4 w-4" /> Panel
                  </Link>
                  <button
                    onClick={logout}
                    className="px-3 py-2 rounded-md text-sm font-medium text-white bg-white/10 hover:bg-white/20 flex items-center gap-2"
                  >
                    <LogOut className="h-4 w-4" /> Cerrar sesión
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-md bg-white text-[#092327] font-semibold hover:bg-gray-100 transition"
                >
                  Iniciar sesión
                </Link>
              )}
            </div>

            <div className="md:hidden flex items-center gap-2">
              <button
                onClick={() => setOpen((o) => !o)}
                className="text-gray-300 hover:text-white"
                aria-label="Abrir menú"
              >
                {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {open && (
          <div className="md:hidden bg-[#092327] border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 py-4 space-y-2">
              {navLinks.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={`block px-3 py-2 rounded-md text-sm ${
                    location.pathname === l.to
                      ? 'bg-white/10 text-white'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {l.label}
                </Link>
              ))}
              {isAuthenticated ? (
                <>
                  <Link
                    to="/admin"
                    onClick={() => setOpen(false)}
                    className="block px-3 py-2 rounded-md text-sm text-white bg-white/10"
                  >
                    Panel de administración
                  </Link>
                  <button
                    onClick={() => { logout(); setOpen(false) }}
                    className="block w-full text-left px-3 py-2 rounded-md text-sm text-white bg-white/10"
                  >
                    Cerrar sesión
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="block px-3 py-2 rounded-md text-sm bg-white text-[#092327] font-semibold text-center"
                >
                  Iniciar sesión
                </Link>
              )}
            </div>
          </div>
        )}
      </nav>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-white/20 bg-[#092327] text-gray-400 text-sm py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center">
            © {new Date().getFullYear()} Representaciones Scaleh. Ferretería en general.
          </p>
        </div>
      </footer>
    </div>
  )
}
