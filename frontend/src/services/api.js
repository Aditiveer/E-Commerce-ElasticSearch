import axios from 'axios'

const api = axios.create({ baseURL: 'http://localhost:5000' })

export async function searchProducts(params) {
  const { data } = await api.get('/api/search', { params })
  return data
}

export async function getSuggestions(q) {
  const { data } = await api.get('/api/suggestions', { params: { q } })
  return data.suggestions || []
}

export async function getAllProducts(page = 1, limit = 12) {
  const { data } = await api.get('/api/products', { params: { page, limit } })
  return data
}


