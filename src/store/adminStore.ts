import { create } from 'zustand'

interface AdminStore {
  data: any
  isAuthenticated: boolean
  isLoading: boolean
  setData: (data: any) => void
  setIsAuthenticated: (isAuthenticated: boolean) => void
}


const useAdminStore = create<AdminStore>((set) => ({
    data: null,
    setData: (data: any) => set({ data }),
    isAuthenticated: typeof window !== 'undefined' && Boolean(localStorage.getItem('pathpr-admin-token')),
    isLoading: false,

    setIsAuthenticated: (isAuthenticated: boolean) => set({ isAuthenticated }),

    getAdminData: (data: any) => set({ data: data }),
}))

export default useAdminStore


