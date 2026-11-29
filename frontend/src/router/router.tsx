import { createBrowserRouter, Navigate, useLocation } from 'react-router-dom'
import { Layout } from '../components/layout/Layout'
import { Home } from '../pages/Home'
import { Products, ProductDetail } from '../pages/Products'
import { About } from '../pages/About'
import { Register } from '../pages/Register'
import { Login } from '../pages/Login'
import { useAuth } from '../hooks/useAuth'
import { Dashboard } from '../pages/admin/Dashboard'
import { ProductList, ProductForm } from '../pages/admin/ProductList'
import { CategoryList } from '../pages/admin/CategoryList'
import { BrandList } from '../pages/admin/BrandList'
import { CustomerList } from '../pages/admin/CustomerList'

function RequireAuth({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isAdmin, loading } = useAuth()
  const location = useLocation()
  if (loading) return null
  if (!isAuthenticated) return <Navigate to="/login" replace state={{ from: location }} />
  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-xl font-bold text-[#092327] mb-2">Acceso denegado</h2>
          <p className="text-gray-600">Se requiere rol de administrador.</p>
        </div>
      </div>
    )
  }
  return <>{children}</>
}

function LoginGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, loading } = useAuth()
  if (loading) return null
  if (isAuthenticated) return <Navigate to="/admin" replace />
  return <>{children}</>
}

export const router = createBrowserRouter([
  { path: '/', element: <Layout><Home /></Layout> },
  { path: '/productos', element: <Layout><Products /></Layout> },
  { path: '/productos/:slug', element: <Layout><ProductDetail /></Layout> },
  { path: '/nosotros', element: <Layout><About /></Layout> },
  { path: '/registrarse', element: <Layout><Register /></Layout> },
  { path: '/login', element: <LoginGuard><Layout><Login /></Layout></LoginGuard> },
  { path: '/admin', element: <RequireAuth><Layout><Dashboard /></Layout></RequireAuth> },
  { path: '/admin/products', element: <RequireAuth><Layout><ProductList /></Layout></RequireAuth> },
  { path: '/admin/products/new', element: <RequireAuth><Layout><ProductForm /></Layout></RequireAuth> },
  { path: '/admin/products/:id', element: <RequireAuth><Layout><ProductForm /></Layout></RequireAuth> },
  { path: '/admin/categories', element: <RequireAuth><Layout><CategoryList /></Layout></RequireAuth> },
  { path: '/admin/brands', element: <RequireAuth><Layout><BrandList /></Layout></RequireAuth> },
  { path: '/admin/customers', element: <RequireAuth><Layout><CustomerList /></Layout></RequireAuth> },
  { path: '*', element: <Layout><div className="p-20 text-center text-gray-500">Página no encontrada</div></Layout> },
])
