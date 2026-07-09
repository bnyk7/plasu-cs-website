import axios from 'axios'

/**
 * Central Axios instance for all backend calls.
 * withCredentials keeps the PHP session cookie flowing so the
 * backend's session-based auth (see middleware/auth.php) works.
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost/plasu-department-backend/api',
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
})

// Normalizes error responses so components can read err.message directly.
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.message || 'Something went wrong. Please try again.'
    return Promise.reject({ message, status: error.response?.status })
  }
)

export const authApi = {
  login: (username, password) => api.post('/login.php', { username, password }),
  logout: () => api.post('/logout.php'),
}

export const announcementsApi = {
  list: (params = {}) => api.get('/announcements.php', { params }),
  getBySlug: (slug) => api.get('/announcements.php', { params: { slug } }),
  create: (payload) => api.post('/announcements.php', payload),
  update: (id, payload) => api.put(`/announcements.php?id=${id}`, payload),
  remove: (id) => api.delete(`/announcements.php?id=${id}`),
}

export const categoriesApi = {
  list: () => api.get('/categories.php'),
  create: (payload) => api.post('/categories.php', payload),
}

export const usersApi = {
  list: () => api.get('/users.php'),
  create: (payload) => api.post('/users.php', payload),
  update: (id, payload) => api.put(`/users.php?id=${id}`, payload),
  remove: (id) => api.delete(`/users.php?id=${id}`),
}

export default api
