import { create } from 'zustand'
import { DashboardData } from '@/types'

interface DashboardDataStore {
  data: DashboardData | null
  isLoading: boolean
  setData: (data: DashboardData) => void
  setIsLoading: (isLoading: boolean) => void
}

const useDashboardDataStore = create<DashboardDataStore>((set) => ({
  data: null,
  isLoading: false,
  setData: (data: DashboardData) => set({ data }),

    setIsLoading: (isLoading: boolean) => set({ isLoading }),
    getDashboardData: (data: DashboardData) => set({ data: data }),


  
}))

export default useDashboardDataStore

