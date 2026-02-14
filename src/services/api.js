import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3000/api'

const client = axios.create({ baseURL: API_BASE, timeout: 8000 })

// Add a simple auth header if token exists
client.interceptors.request.use(cfg => {
  const token = localStorage.getItem('authToken')
  if(token) cfg.headers['Authorization'] = `Bearer ${token}`
  return cfg
})

export async function get(path, params){
  const res = await client.get(path, { params })
  return res.data
}

export async function post(path, body){
  const res = await client.post(path, body)
  return res.data
}

export async function put(path, body){
  const res = await client.put(path, body)
  return res.data
}

export async function del(path){
  const res = await client.delete(path)
  return res.data
}

export default client
