import useRecentDrawsStore from "@/store/recentDrawsStore";
import { RecentDraw } from "@/types";
import api from "@/utils/axios";
import { useEffect } from "react";

export default function recentDrawsData() {

    const { data, isLoading, setData, setIsLoading } = useRecentDrawsStore();

    const fetchRecentDraws = async () => {
        try {
            setIsLoading(true);
            const response = await api.get('/admin/recentDraws');
            setData(response.data)
            setIsLoading(false);
        } catch (error) {
            console.log(error);
        }
    }

    const addRecentDraw = async (data: RecentDraw) => {
        try {
            setIsLoading(true);
            const response = await api.post('/admin/recentDraws', {data});
            console.log(response);
            setIsLoading(false);
        } catch (error) {
            console.log(error);
            setIsLoading(false);
        }
    }

    useEffect(() => {
        fetchRecentDraws();
    }, []);

    return {
        data,
        addRecentDraw,
        isLoading,
    }

}