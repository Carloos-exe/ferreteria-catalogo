import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { catalogApi, adminApi } from '../../api/client'
import type { Product } from '../../api/client'

export function ProductList() {
  const [products, setProducts] = useState<Product[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(false)
  const [deleting, setDeleting] = useState<number | null>(null)

  useEffect(() => {
    load()
  }, [search])

  const load = async () => {
    setLoading(true)
    try {
      const r = await catalogApi.products({ search: search || undefined })
      setProducts(r.data.data)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: number) => {
    if (!window.confirm('¿Eliminar este producto?')) return
    setDeleting(id)
    try {
      await adminApi.products.delete(id)
      setProducts(products.filter((p) => p.id !== id))
    } catch {
      alert('No se pudo eliminar.')
    } finally {
      setDeleting(null)
    }
  }

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#092327]">Productos</h1>
          <p className="text-gray-600">Administración del catálogo</p>
        </div>
        <Link to="/admin/products/new" className="px-4 py-2 bg-[#092327] text-white rounded-lg hover:bg-white/10 transition">
          + Nuevo producto
        </Link>
      </div>

      <div className="mb-6">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar producto..."
          className="px-3 py-2 border border-gray-300 rounded-md w-full md:w-80 focus:ring-2 focus:ring-[#092327] outline-none"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse border-gray-200">
          <thead>
            <tr className="bg-gray-50 text-gray-600 text-xs uppercase">
              <th className="px-4 py-3 border-b">Imagen</th>
              <th className="px-4 py-3 border-b">Nombre</th>
              <th className="px-4 py-3 border-b">Categoría</th>
              <th className="px-4 py-3 border-b">Marca</th>
              <th className="px-4 py-3 border-b text-right">Precio</th>
              <th className="px-4 py-3 border-b text-center">Stock</th>
              <th className="px-4 py-3 border-b text-center">Estado</th>
              <th className="px-4 py-3 border-b text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {loading ? (
              <tr><td colSpan={8} className="px-4 py-8 text-center">Cargando…</td></tr>
            ) : filtered.length === 0 ? (
              <tr><td colSpan={8} className="px-4 py-8 text-center text-gray-500">Sin productos.</td></tr>
            ) : (
              filtered.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center text-gray-400 text-xs">{p.image_url ? <img src={p.image_url} className="w-full h-full object-cover" /> : '📦'}</div>
                  </td>
                  <td className="px-4 py-3 font-medium">{p.name}</td>
                  <td className="px-4 py-3">{p.category?.name ?? '—'}</td>
                  <td className="px-4 py-3">{p.brand?.name ?? '—'}</td>
                  <td className="px-4 py-3 text-right font-mono">${p.price.toLocaleString('es-MX')}</td>
                  <td className="px-4 py-3 text-center">{p.stock}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      p.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                    }`}>{p.is_active ? 'Activo' : 'Inactivo'}</span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Link to={`/admin/products/${p.id}`} className="text-[#092327] hover:underline mr-3">Editar</Link>
                    <button onClick={() => handleDelete(p.id)} disabled={deleting === p.id} className="text-red-600 hover:underline text-xs">
                      {deleting === p.id ? 'Eliminando…' : 'Eliminar'}
                    </button>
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

export function ProductForm() {
  const [mode, setMode] = useState<'create' | 'edit'>('create')
  const [product, setProduct] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [categories, setCategories] = useState<any[]>([])
  const [brands, setBrands] = useState<any[]>([])
  const navigate = useNavigate()
  const slugRef = useRef<HTMLInputElement>(null)
  const originalName = product?.name ?? ''

  const slugify = (text: string) => text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+|-+$/g, '')

  useEffect(() => {
    catalogApi.categories().then((r) => setCategories(r.data))
    catalogApi.brands().then((r) => setBrands(r.data))
  }, [])

  useEffect(() => {
    const pid = window.location.pathname.split('/').pop()
    if (pid && pid !== 'new') {
      setMode('edit')
      catalogApi.product(pid).then((r) => setProduct(r.data))
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    const form = new FormData(e.currentTarget as HTMLFormElement)
    const pid = window.location.pathname.split('/').pop()
    const isEdit = pid && pid !== 'new'
    try {
      if (isEdit) {
        await adminApi.products.update(Number(pid), form)
      } else {
        await adminApi.products.create(form)
      }
      navigate('/admin/products')
    } catch (err: any) {
      alert(err.response?.data?.message || 'Error guardando producto.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-[#092327] mb-6">{mode === 'create' ? 'Nuevo producto' : 'Editar producto'}</h1>
      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-8 rounded-xl shadow-sm border border-gray-200">
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
            <input name="name" defaultValue={product?.name ?? ''} required onChange={(e) => {
              if (slugRef.current && (slugRef.current.value === '' || slugRef.current.value === slugify(originalName))) {
                slugRef.current.value = slugify(e.target.value)
              }
            }} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#092327] outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Slug</label>
            <input ref={slugRef} name="slug" defaultValue={product?.slug ?? ''} required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#092327] outline-none" />
          </div>
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Descripción</label>
            <textarea name="description" defaultValue={product?.description ?? ''} rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#092327] outline-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Precio</label>
              <input name="price" type="number" step="0.01" defaultValue={product?.price ?? ''} required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#092327] outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
              <input name="stock" type="number" defaultValue={product?.stock ?? ''} required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#092327] outline-none" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Categoría</label>
              <select name="category_id" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#092327] outline-none">
                <option value="">Seleccionar</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id} selected={product?.category_id === c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Marca</label>
              <select name="brand_id" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#092327] outline-none">
                <option value="">Seleccionar</option>
                {brands.map((b) => (
                  <option key={b.id} value={b.id} selected={product?.brand_id === b.id}>{b.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Imagen</label>
            <input name="image" type="file" accept="image/*" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#092327] outline-none" />
            {product?.image_path && (
              <p className="text-xs text-gray-500 mt-1">Actual: {product.image_path}</p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <input name="is_active" type="checkbox" defaultChecked={product?.is_active !== false} className="w-4 h-4 text-[#092327] border-gray-300 rounded" />
            <label className="text-sm text-gray-700">¿Activo?</label>
          </div>
        </div>
        <button type="submit" disabled={loading} className="w-full py-3 bg-[#092327] text-white font-semibold rounded-lg hover:bg-white/10 disabled:opacity-60 transition">
          {loading ? 'Guardando…' : mode === 'create' ? 'Crear producto' : 'Guardar cambios'}
        </button>
        <Link to="/admin/products" className="mt-4 inline-block text-sm text-gray-600 hover:underline">Cancelar</Link>
      </form>
    </div>
  )
}
