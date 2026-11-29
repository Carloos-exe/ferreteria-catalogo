import { Link } from 'react-router-dom'
import { LayoutIcon, ShoppingCart, Users, Store } from 'lucide-react'

const stat = (Icon: React.ElementType, value: React.ReactNode, label: string) => (
  <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
    <div className="flex items-center gap-3">
      <div className="p-2 rounded bg-[#092327]/10 text-[#092327]"><Icon /></div>
      <div>
        <p className="text-xs text-gray-500 uppercase">{label}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </div>
  </div>
)

export function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-[#092327] mb-8">Panel de administración</h1>
      <div className="grid gap-6 md:grid-cols-4 mb-8">
        {stat(LayoutIcon, '7', 'Productos')}
        {stat(Store, '5', 'Categorías')}
        {stat(ShoppingCart, '5', 'Marcas')}
        {stat(Users, '1', 'Administrador')}
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <Link to="/admin/products" className="p-6 border border-gray-200 rounded-xl hover:border-[#092327]/50 hover:bg-[#092327]/5 transition group">
          <div className="flex items-center gap-3">
            <Store className="text-[#092327] group-hover:text-[#092327]" />
            <span className="font-semibold text-gray-900">Gestionar productos</span>
          </div>
        </Link>
        <Link to="/admin/customers" className="p-6 border border-gray-200 rounded-xl hover:border-[#092327]/50 hover:bg-[#092327]/5 transition group">
          <div className="flex items-center gap-3">
            <Users className="text-[#092327] group-hover:text-[#092327]" />
            <span className="font-semibold text-gray-900">Ver clientes</span>
          </div>
        </Link>
      </div>
    </div>
  )
}
