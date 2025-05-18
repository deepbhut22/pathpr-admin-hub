import { RecentDraw } from "@/types";
import { create } from "zustand";

interface RecentDrawState {
    data: RecentDraw[] | null;
    isLoading: boolean;
    setData: (data: RecentDraw[]) => void;
    setIsLoading: (isLoading: boolean) => void;
    addNewRecentDraw: (data: RecentDraw) => void;
}

const useRecentDrawsStore = create<RecentDrawState>((set) => ({
    data: null,
    isLoading: false,

    setData: (data: RecentDraw[]) => set({ data }),
    setIsLoading: (isLoading: boolean) => set({ isLoading }),
    addNewRecentDraw: (newData: RecentDraw) => set((state) => ({
        data: state.data ? [...state.data, newData] : [newData]
    })),
}))

export default useRecentDrawsStore;