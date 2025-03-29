import { useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import api from "../contexts/api";


export function useApi() {
    const authContext = useAuth();

    useEffect(() => {

        const responseInterceptor = api.interceptors.response.use(
            (response) => response,
            (error) => {
                if (error.response.status === 401) {
                    authContext.setUser(null)
                }
                return Promise.reject(error)
            }
        );

        return () => {
            api.interceptors.response.eject(responseInterceptor)
        }
        
    }, [authContext.user])

    return api;
}