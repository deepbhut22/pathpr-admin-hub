import useAdminStore from "@/store/adminStore"
import api from "@/utils/axios"
import { useEffect, useState } from "react"
const useAdminData = () => {
    const { data, setData, setIsAuthenticated } = useAdminStore();
    const [isLoading, setIsLoading] = useState(false);

    const login = async (email: string, password: string) => {
        const response = await api.post('/admin/login', {
            email: email,
            password: password,
        });
        if (response.data?.token) {
            localStorage.setItem('pathpr-admin-token', response.data.token);
        }
        setIsAuthenticated(true);
        return response.data;
    }

    const getAdminData = async () => {
        setIsLoading(true);
        const response = await api.get('/admin/getAdminData');
        setData(response.data)
        setIsLoading(false);
 
    }
 
    useEffect(() => {
        // getAdminData()
    }, [])
    
    return {
        data,
        isLoading,
        login,
    }
}

export default useAdminData;
