import useDashboardDataStore from "@/store/dashboardDataStore";
import api from "@/utils/axios";
import { useEffect } from "react";

export default function useDashboardData() {
    const { data, setData, setIsLoading, isLoading } = useDashboardDataStore();

    const getDashboardData = async () => {
        try {
            setIsLoading(true);
            const response = await api.get('/admin/dashboard');
            console.log(response);
            setData(response.data);
            setIsLoading(false);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
            setIsLoading(false);
        }
    }

    useEffect(() => {
        getDashboardData();
    }, []);

    return { data, isLoading }; 
}   