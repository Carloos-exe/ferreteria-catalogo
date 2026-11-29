import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export function Login() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [errors, setErrors] = useState<Record<string, string[]>>({})
  const navigate = useNavigate()
  const { login } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const form = new FormData(e.currentTarget as HTMLFormElement)
    try {
      await login(form.get('email') as string, form.get('password') as string)
      navigate('/admin', { replace: true })
    } catch (err: any) {
      setErrors(err.response?.data?.errors ?? {})
      setError(err.response?.data?.message || 'Credenciales incorrectas.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 mb-6">
          <h1 className="text-2xl font-bold text-[#092327] mb-2">Iniciar sesión</h1>
          <p className="text-sm text-gray-600">Área de administración</p>
        </div>
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">{error}</div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Correo electrónico</label>
              <input
                name="email"
                type="email"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#092327] outline-none"
              />
              {errors.email && <p className="text-red-600 text-xs mt-1">{errors.email[0]}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
              <input
                name="password"
                type="password"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#092327] outline-none"
              />
              {errors.password && <p className="text-red-600 text-xs mt-1">{errors.password[0]}</p>}
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[#092327] text-white font-semibold rounded-lg hover:bg-white/10 disabled:opacity-60 transition"
          >
            {loading ? 'Ingresando...' : 'Ingresar'}
          </button>
        </form>
        <p className="text-center text-sm text-gray-600 mt-6">
          Credenciales de prueba: <br />
          <span className="text-[#092327] font-mono text-xs">admin@scaleh.local / password</span>
        </p>
      </div>
    </div>
  )
}
