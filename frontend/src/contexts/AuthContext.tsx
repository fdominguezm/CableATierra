import React, { createContext, useContext, useState, useEffect } from 'react';
import axios, { AxiosResponse } from 'axios';

interface User {
    id: string;
    name: string;
    email: string;
    password: string|null;
    provider: string;
    profilePicture: null;
}

interface AuthContextType {
    user: User | null;
    isLoggedIn: boolean;
    setUser: React.Dispatch<React.SetStateAction<User | null>>;
    setIsLoggedIn: React.Dispatch<React.SetStateAction<boolean>>;
    loading: boolean;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

    useEffect(() => {
        const checkSession = async () => {
            try {
                const response: AxiosResponse<User> = await axios.get('/users/me', {
                    withCredentials: true,
                });
                setUser(response.data);
            } catch (error) {
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        checkSession();
    }, []);

    const logout = async (): Promise<void> => {
        try {
            await axios.post('/api/auth/logout', {}, { withCredentials: true });
            setUser(null);
        } catch (error) {
            console.error('Logout failed:', error);
        }
    };

    const value: AuthContextType = {
        user,
        setUser,
        loading,
        logout,
        isLoggedIn,
        setIsLoggedIn
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth(): AuthContextType {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}