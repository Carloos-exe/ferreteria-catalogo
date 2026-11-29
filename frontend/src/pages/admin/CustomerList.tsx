import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { adminApi } from '../../api/client'
import type { Customer } from '../../api/client'

export function CustomerList() {
  const [items, setItems] = useState<Customer[]>([])
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(1)
  const [meta, setMeta] = useState<{ current_page: number; last_page: number; total: number }>({
    current_page: 1,
    last_page: 1,
    total: 0,
  })

  useEffect(() => {
    load()
  }, [page])

  const load = async () => {
    setLoading(true)
    try {
      const r = await adminApi.customers.index({ page })
      setItems(r.data.data)
      setMeta(r.data.meta)
    } catch {
      alert('No se pudo cargar el listado de clientes.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#092327]">Clientes</h1>
          <p className="text-gray-600">Listado de clientes registrados</p>
        </div>
        <Link to="/admin" className="px-4 py-2 bg-[#092327] text-white rounded-lg hover:bg-white/10">Volver al panel</Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse border-gray-200 divide-y divide-gray-200">
          <thead>
            <tr className="bg-gray-50 text-gray-600 text-xs">
              <th className="px-4 py-3 border-b">Nombre</th>
              <th className="px-4 py-3 border-b">Correo</th>
              <th className="px-4 py-3 border-b">Teléfono</th>
              <th className="px-4 py-3 border-b">Fecha de registro</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={4} className="px-4 py-8 text-center">Cargando…</td></tr>
            ) : items.length === 0 ? (
              <tr><td colSpan={4} className="px-4 py-8 text-center text-gray-500">Sin clientes registrados.</td></tr>
            ) : (
              items.map((c) => (
                <tr key={c.id}>
                  <td className="px-4 py-3 font-medium">{c.name}</td>
                  <td className="px-4 py-3">{c.email}</td>
                  <td className="px-4 py-3 text-gray-600">{c.phone ?? '—'}</td>
                  <td className="px-4 py-3 text-gray-600">{c.created_at}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-gray-600">
        <span>Mostrando {meta.total} cliente{meta.total !== 1 ? 's' : ''}</span>
        <div className="flex gap-1">
          {page > 1 && (
            <button onClick={() => setPage(page - 1)} className="px-3 py-1.5 border border-gray-300 rounded-md hover:bg-gray-50">Anterior</button>
          )}
          <span className="px-3 py-1.5 border border-gray-300 rounded-md bg-[#092327]/5">Página {page} de {meta.last_page}</span>
          {page < meta.last_page && (
            <button onClick={() => setPage(page + 1)} className="px-3 py-1.5 border border-gray-300 rounded-md hover:bg-gray-50">Siguiente</button>
          )}
        </div>
      </div>
    </div>
  )
}
