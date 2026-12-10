
import axios from 'axios';

const API = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080',
    headers: {
        'Content-Type': 'application/json'
    }
});

// Automatically attach JWT token to protected API requests
API.interceptors.request.use(
    (config) => {
        const isPublicRequest =
            config.url?.includes('/api/public/');

        if (isPublicRequest) {
            delete config.headers.Authorization;
        } else {
            const token = localStorage.getItem('token');

            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        }

        return config;
    },
    (error) => Promise.reject(error)
);

export default API;
