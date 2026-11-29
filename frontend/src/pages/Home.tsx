import { Link } from 'react-router-dom'

export function Home() {
  return (
    <div>
      <section className="relative bg-[#092327] text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-60"></div>
        <div className="relative max-w-7xl mx-auto px-4 py-20 lg:py-32 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Representaciones Scaleh</h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Ferretería en general. Más de 20 años de compromiso, calidad y cercanía con nuestros clientes.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/productos" className="px-8 py-3 bg-white text-[#092327] font-semibold rounded-lg hover:bg-gray-100 transition">Ver productos</Link>
            <Link to="/nosotros" className="px-8 py-3 border border-white/20 text-white rounded-lg hover:bg-white/10 transition">Nosotros</Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#092327] mb-8">Nuestros productos</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center hover:shadow-md transition">
                <div className="w-16 h-16 bg-gray-100 rounded-lg mx-auto mb-4 flex items-center justify-center text-gray-400">🛠️</div>
                <h3 className="font-semibold text-gray-900">Categoría {i}</h3>
                <p className="text-xs text-gray-500 mt-2">Explora nuestro catálogo</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
