import useAdminStore from "@/store/adminStore"
import api from "@/utils/axios"
import { useEffect, useState } from "react"
const useAdminData = () => {
    const { data, setData, setIsAuthenticated } = useAdminStore();
    const [isLoading, setIsLoading] = useState(false);

    const login = async () => {
        try {
            const response = await api.post('/admin/login', {
                email: 'admin@pathpr.ca',
                password: 'admin',
            });
            console.log(response);
            // localStorage.setItem('pathpr-admin-token', response.data.token);
            setIsAuthenticated(true);
        } catch (error) {
            console.log(error);
        }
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
