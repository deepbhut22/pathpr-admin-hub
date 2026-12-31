import axios from 'axios';

const api = axios.create({
    baseURL: 'https://api.pathpr.ca/api',
});

api.interceptors.request.use((config) => {
    const publicRoutes = ['/auth/login', '/auth/register', '/admin/login'];

    if (!publicRoutes.some(route => config.url?.includes(route))) {
        const token =
            localStorage.getItem('pathpr-admin-token') ||
            localStorage.getItem('canda-pathway-auth-token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
    }

    return config;
});


api.interceptors.response.use(
    (response) => response,
    (error) => {
        const isAuthRoute = window.location.pathname.includes('/login') || window.location.pathname.includes('/register');

        if (error.response?.status === 401 && !isAuthRoute) {
            localStorage.removeItem('pathpr-admin-token');
            localStorage.removeItem('canda-pathway-auth-token');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);


export default api;
