import axios from 'axios';

const instance = axios.create({
    baseURL: `${import.meta.env.VITE_BACKEND_URL}/api`, // Your Spring backend URL
    withCredentials: true, // Important for session cookies
});

export default instance;