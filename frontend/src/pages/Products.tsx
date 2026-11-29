import { useState, useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { catalogApi } from '../api/client'
import type { Product, Category, Brand } from '../api/client'

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link to={`/productos/${product.slug}`} className="block">
      <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition">
        <div className="h-48 bg-gray-100 rounded-lg mb-4 flex items-center justify-center overflow-hidden relative group">
          {product.image_url ? (
            <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">📦</div>
          )}
          <span className="absolute top-2 right-2 bg-white/90 backdrop-blur text-xs font-semibold px-2 py-1 rounded border border-gray-200">
            ${product.price.toLocaleString('es-MX')}
          </span>
        </div>
        <h3 className="font-semibold text-gray-900 mb-1 line-clamp-1">{product.name}</h3>
        <p className="text-sm text-gray-500 mb-3 line-clamp-2">{product.description ?? 'Sin descripción.'}</p>
        <div className="flex items-center justify-between text-xs text-gray-400">
          <span>{product.category?.name ?? 'Sin categoría'}</span>
          <span className="font-bold text-[#092327]">${product.price.toLocaleString('es-MX')}</span>
        </div>
      </div>
    </Link>
  )
}

export function Products() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)
  const [meta, setMeta] = useState<any>(null)
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [brandFilter, setBrandFilter] = useState('')
  const [page, setPage] = useState(1)
  const [categories, setCategories] = useState<Category[]>([])
  const [brands, setBrands] = useState<Brand[]>([])

  useEffect(() => {
    loadCatalog()
  }, [])

  useEffect(() => {
    catalogApi.categories().then((r) => setCategories(r.data))
    catalogApi.brands().then((r) => setBrands(r.data))
  }, [])

  useEffect(() => {
    setPage(1)
    loadCatalog()
  }, [search, categoryFilter, brandFilter])

  const loadCatalog = async () => {
    setLoading(true)
    try {
      const r = await catalogApi.products({
        search,
        category: categoryFilter || undefined,
        brand: brandFilter || undefined,
        page,
      })
      setProducts(r.data.data)
      setMeta(r.data.meta)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center gap-4 mb-8">
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-[#092327]">Nuestros productos</h1>
          <p className="text-gray-600">Catálogo de ferretería en general</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar producto..."
            className="px-4 py-2 border border-gray-300 rounded-md w-full sm:w-64 focus:ring-2 focus:ring-[#092327] outline-none"
          />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md w-full sm:w-64 focus:ring-2 focus:ring-[#092327] outline-none"
          >
            <option value="">Todas las categorías</option>
            {categories.map((c) => (
              <option key={c.id} value={c.slug}>{c.name}</option>
            ))}
          </select>
          <select
            value={brandFilter}
            onChange={(e) => setBrandFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md w-full sm:w-64 focus:ring-2 focus:ring-[#092327] outline-none"
          >
            <option value="">Todas las marcas</option>
            {brands.map((b) => (
              <option key={b.id} value={b.slug}>{b.name}</option>
            ))}
          </select>
          <button
            onClick={() => { setSearch(''); setCategoryFilter(''); setBrandFilter('') }}
            className="px-4 py-2 bg-[#092327] text-white rounded-md hover:bg-white/10 transition"
          >
            Limpiar
          </button>
        </div>
      </div>

      <div className="grid gap-4 mb-8 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
        {products.length === 0 && !loading && (
          <div className="col-span-full py-12 text-center text-gray-500">No se encontraron productos.</div>
        )}
      </div>

      {meta && (
        <nav className="flex items-center justify-between text-sm text-gray-600">
          <div>
            Mostrando <span className="font-semibold">{meta.from}</span> a{' '}
            <span className="font-semibold">{meta.to}</span> de <span className="font-semibold">{meta.total}</span>
          </div>
          <div className="flex gap-1">
            <button
              disabled={meta.current_page === 1 || loading}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="px-3 py-1.5 border border-gray-300 rounded-md disabled:opacity-50 hover:bg-gray-50"
            >
              Anterior
            </button>
            <span className="px-3 py-1.5 text-gray-900 font-medium">
              Página {meta.current_page} de {meta.last_page}
            </span>
            <button
              disabled={meta.current_page === meta.last_page || loading}
              onClick={() => setPage((p) => p + 1)}
              className="px-3 py-1.5 border border-gray-300 rounded-md disabled:opacity-50 hover:bg-gray-50"
            >
              Siguiente
            </button>
          </div>
        </nav>
      )}
    </div>
  )
}

export function ProductDetail() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!slug) return
    catalogApi.product(slug)
      .then((r) => setProduct(r.data))
      .catch(() => navigate('/productos'))
      .finally(() => setLoading(false))
  }, [slug, navigate])

  if (loading) return <div className="py-20 text-center">Cargando...</div>
  if (!product) return <div className="py-20 text-center">Producto no encontrado.</div>

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <Link to="/productos" className="text-sm text-[#092327] hover:underline mb-4 inline-block">← Volver a productos</Link>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-gray-100 rounded-xl h-[400px] flex items-center justify-center overflow-hidden relative">
          {product.image_url ? (
            <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400 text-4xl">📦</div>
          )}
        </div>
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-1 bg-[#092327]/10 text-[#092327] text-xs font-semibold rounded">{product.category?.name ?? 'Sin categoría'}</span>
            <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-semibold rounded">{product.brand?.name ?? 'Sin marca'}</span>
          </div>
          <h1 className="text-3xl font-bold text-[#092327] mb-2">{product.name}</h1>
          <p className="text-gray-600 mb-6">{product.description ?? 'Sin descripción.'}</p>
          <div className="mb-6">
            <span className="text-3xl font-bold text-[#092323]">{product.price.toLocaleString('es-MX', { style: 'currency', currency: 'MXN' })}</span>
            <span className="ml-3 text-gray-500">{product.stock > 0 ? 'Disponible' : 'Agotado'}</span>
          </div>
          {product.stock > 0 && (
            <button className="px-8 py-3 bg-[#092327] text-white rounded-lg hover:bg-white/10 transition">
              Agregar al cotizador
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
