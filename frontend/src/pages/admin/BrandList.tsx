import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { catalogApi, adminApi } from '../../api/client'
import type { Brand } from '../../api/client'

export function BrandList() {
  const [items, setItems] = useState<Brand[]>([])
  const [loading, setLoading] = useState(false)
  const [name, setName] = useState('')
  const [slug, setSlug] = useState('')

  useEffect(() => {
    catalogApi.brands().then((r) => setItems(r.data))
  }, [])

  const add = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await adminApi.brands.create({ name, slug })
      setItems([...items, { id: 0, name, slug, created_at: '' } as Brand])
      setName(''); setSlug('')
    } catch (err: any) {
      alert(err.response?.data?.message || 'Error creando marca.')
    } finally {
      setLoading(false)
    }
  }

  const remove = async (id: number) => {
    if (!window.confirm('¿Eliminar esta marca?')) return
    try {
      await adminApi.brands.delete(id)
      setItems(items.filter((b) => b.id !== id))
    } catch {
      alert('No se pudo eliminar.')
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#092327]">Marcas</h1>
          <p className="text-gray-600">Gestión de marcas de productos</p>
        </div>
        <Link to="/admin/products" className="px-4 py-2 bg-[#092327] text-white rounded-lg hover:bg-white/10">Volver a productos</Link>
      </div>

      <form onSubmit={add} className="grid md:grid-cols-3 gap-3 mb-8">
        <input
          value={name} onChange={(e) => setName(e.target.value)}
          placeholder="Nombre" required
          className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#092327] outline-none"
        />
        <input
          value={slug} onChange={(e) => setSlug(e.target.value)}
          placeholder="slug" required
          className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#092327] outline-none"
        />
        <button type="submit" disabled={loading} className="px-4 py-2 bg-[#092327] text-white rounded-md hover:bg-white/10 disabled:opacity-60">
          Agregar
        </button>
      </form>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse border-gray-200 divide-y divide-gray-200">
          <thead>
            <tr className="bg-gray-50 text-gray-600 text-xs">
              <th className="px-4 py-3 border-b">Nombre</th>
              <th className="px-4 py-3 border-b">Slug</th>
              <th className="px-4 py-3 border-b text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={3} className="px-4 py-8 text-center">Cargando…</td></tr>
            ) : items.length === 0 ? (
              <tr><td colSpan={3} className="px-4 py-8 text-center text-gray-500">Sin marcas.</td></tr>
            ) : (
              items.map((b) => (
                <tr key={b.id}>
                  <td className="px-4 py-3 font-medium">{b.name}</td>
                  <td className="px-4 py-3 font-mono text-xs">{b.slug}</td>
                  <td className="px-4 py-3 text-center">
                    <button onClick={() => remove(b.id)} className="text-red-600 text-xs hover:underline">Eliminar</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
