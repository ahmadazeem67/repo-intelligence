import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Repository endpoints
export const repositoryAPI = {
  uploadZip: (file) => {
    const formData = new FormData()
    formData.append('file', file)
    return api.post('/ingestion/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  },

  uploadGitHub: (url) => api.post('/ingestion/github', { url }),

  getRepository: (id) => api.get(`/repositories/${id}`),
}

// Query endpoints
export const queryAPI = {
  ask: (repoId, question, sources = []) => 
    api.post('/query/ask', { repository_id: repoId, question, sources }),

  search: (repoId, query) => 
    api.post('/query/search', { repository_id: repoId, query }),
}

// Documentation endpoints
export const documentationAPI = {
  generate: (repoId) => api.post(`/documentation/generate/${repoId}`),

  getDocumentation: (repoId) => api.get(`/documentation/${repoId}`),
}

// Health endpoints
export const healthAPI = {
  getHealth: (repoId) => api.get(`/health/${repoId}`),
}

export default api
