import axios, { AxiosError } from 'axios'
import type { InternalAxiosRequestConfig } from 'axios'

const API_BASE = '/api'

export const api = axios.create({ baseURL: API_BASE })

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem('scaleh_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (res) => {
    const data = res.data
    if (
      data &&
      typeof data === 'object' &&
      !Array.isArray(data) &&
      'data' in data &&
      !('meta' in data || 'links' in data)
    ) {
      return { ...res, data: data.data }
    }
    return res
  },
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('scaleh_token')
      localStorage.removeItem('scaleh_user')
      if (typeof window !== 'undefined' && window.location.pathname !== '/login') {
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  }
)

export type Product = {
  id: number
  name: string
  slug: string
  description: string | null
  price: number
  stock: number
  is_active: boolean
  image_url: string | null
  category_id: number
  brand_id: number
  category: { id: number; name: string; slug: string } | null
  brand: { id: number; name: string; slug: string } | null
  created_at: string
}

export type Category = { id: number; name: string; slug: string; description: string | null; created_at: string }
export type Brand = { id: number; name: string; slug: string; created_at: string }
export type Customer = {
  id: number
  name: string
  first_name: string
  last_name: string
  email: string
  phone: string | null
  created_at: string
}
export type User = { id: number; name: string; email: string; is_admin: boolean }
export type AuthResponse = { user: User; token: string }

export const authApi = {
  login: (email: string, password: string) =>
    api.post<AuthResponse>('/auth/login', { email, password }),
  me: () => api.get<User>('/auth/me'),
  logout: () => api.post('/auth/logout'),
}

export const catalogApi = {
  products: (params?: { search?: string; category?: string; brand?: string; page?: number }) =>
    api.get<{ data: Product[]; meta: any; links: any }>('/products', { params }),
  product: (slug: string) => api.get<Product>(`/products/${slug}`),
  categories: () => api.get<Category[]>('/categories'),
  brands: () => api.get<Brand[]>('/brands'),
}

export const adminApi = {
  products: {
    create: (body: FormData) => api.post<Product>('/products', body),
    update: (id: number, body: FormData) => api.put<Product>(`/products/${id}`, body),
    delete: (id: number) => api.delete(`/products/${id}`),
  },
  categories: {
    create: (body: { name: string; slug: string; description?: string }) =>
      api.post<Category>('/categories', body),
    update: (id: number, body: { name?: string; slug?: string; description?: string }) =>
      api.put<Category>(`/categories/${id}`, body),
    delete: (id: number) => api.delete(`/categories/${id}`),
  },
  brands: {
    create: (body: { name: string; slug: string }) => api.post<Brand>('/brands', body),
    update: (id: number, body: { name?: string; slug?: string }) =>
      api.put<Brand>(`/brands/${id}`, body),
    delete: (id: number) => api.delete(`/brands/${id}`),
  },
  customers: {
    index: (params?: { page?: number }) =>
      api.get<{ data: Customer[]; meta: any; links: any }>('/customers', { params }),
  },
}

export const customerApi = {
  register: (body: {
    first_name: string
    last_name: string
    email: string
    phone?: string
    password: string
    password_confirmation: string
  }) => api.post('/customers', body),
}
