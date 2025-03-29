import axios from 'axios';

const instance = axios.create({
    baseURL: 'http://localhost:8080/api', // Your Spring backend URL
    withCredentials: true, // Important for session cookies
});

export default instance;