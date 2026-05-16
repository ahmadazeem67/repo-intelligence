import { create } from 'zustand'

export const useRepositoryStore = create((set) => ({
  repository: null,
  loading: false,
  error: null,

  setRepository: (repo) => set({ repository: repo, error: null }),
  
  setLoading: (loading) => set({ loading }),
  
  setError: (error) => set({ error }),
  
  clearRepository: () => set({ repository: null, error: null }),
}))
