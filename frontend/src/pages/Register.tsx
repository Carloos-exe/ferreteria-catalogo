import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { customerApi } from '../api/client'

export function Register() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [errors, setErrors] = useState<Record<string, string[]>>({})
  const [success, setSuccess] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const form = new FormData(e.currentTarget as HTMLFormElement)
    const body = {
      first_name: form.get('first_name') as string,
      last_name: form.get('last_name') as string,
      email: form.get('email') as string,
      phone: (form.get('phone') as string) || undefined,
      password: form.get('password') as string,
      password_confirmation: form.get('password_confirmation') as string,
    }
    try {
      await customerApi.register(body)
      setSuccess(true)
    } catch (err: any) {
      setErrors(err.response?.data?.errors ?? {})
      setError(err.response?.data?.message || 'No se pudo completar el registro.')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="max-w-md mx-auto py-12 px-4 text-center">
        <div className="bg-green-100 border border-green-400 text-green-700 px-6 py-4 rounded-lg mb-6">
          ¡Registro exitoso! Ya quedaste registrado como cliente.
        </div>
        <button
          onClick={() => navigate('/productos')}
          className="px-6 py-2 bg-[#092327] text-white rounded-lg hover:bg-white/10 transition"
        >
          Ir a productos
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-md mx-auto py-12 px-4">
      <h1 className="text-2xl font-bold text-[#092327] mb-6">Registro de cliente</h1>
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">{error}</div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-8 rounded-xl shadow-sm border border-gray-200">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
            <input name="first_name" type="text" required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#092327] outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Apellido</label>
            <input name="last_name" type="text" required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#092327] outline-none" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Correo electrónico</label>
          <input name="email" type="email" required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#092327] outline-none" />
          {errors.email && <p className="text-red-600 text-xs mt-1">{errors.email[0]}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
          <input name="phone" type="tel" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#092327] outline-none" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
            <input name="password" type="password" required minLength={6} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#092327] outline-none" />
          {errors.password && <p className="text-red-600 text-xs mt-1">{errors.password[0]}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Confirmar contraseña</label>
            <input name="password_confirmation" type="password" required minLength={6} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#092327] outline-none" />
          {errors.password_confirmation && <p className="text-red-600 text-xs mt-1">{errors.password_confirmation[0]}</p>}
          </div>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-[#092327] text-white font-semibold rounded-lg hover:bg-white/10 disabled:opacity-60 transition"
        >
          {loading ? 'Registrando...' : 'Registrarme'}
        </button>
        <p className="text-center text-sm text-gray-600 mt-4">
          ¿Ya tienes cuenta de admin? <LinkToLogin />
        </p>
      </form>
    </div>
  )
}

function LinkToLogin() {
  const navigate = useNavigate()
  return (
    <span
      onClick={() => navigate('/login')}
      className="text-[#092327] font-medium cursor-pointer hover:underline"
    >
      Iniciar sesión como admin
    </span>
  )
}
