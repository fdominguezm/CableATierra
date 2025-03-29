import React, { createContext, useContext, useEffect, useState } from 'react';
import User from '../models/User';
import api from '../contexts/api'

interface AuthContextType {
    user: User | null;
    setUser: React.Dispatch<React.SetStateAction<User | null>>;
    loading: boolean;
    handleLogout: () => Promise<void>;
    handleEmailPasswordLogin: (email: string, password: string) => Promise<void>;
    handleRegister: (email: string, name: string, password: string, repeatPassword: string) => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkSession = async () => {
            await api.get('/users/me')
                .then((response) => {
                    setUser(response.data)
                    setLoading(false)
                })
                .catch(() => {
                    setUser(null)
                    setLoading(false)
                })
        };

        checkSession();
    }, []);

    const handleLogout = async (): Promise<void> => {
        await api.post('/auth/logout')
            .then(() => {
                setUser(null)
            }).catch(() => {
                console.log("Error In Logout")
            })
    };

    const handleEmailPasswordLogin = async (email: string, password: string): Promise<void> => {
        await api.post('/auth/login', {
            email,
            password
        })
            .then((response) => {
                setUser(response.data)
            })
            .catch(() => setUser(null))
    };

    const handleRegister = async (email: string, name: string, password: string, repeatPassword: string): Promise<void> => {
        await api.post('/auth/register', {
            email,
            name,
            password,
            repeatPassword
        })
            .then((response) => {
                setUser(response.data)
            })
            .catch(() => setUser(null))
    };

    const value: AuthContextType = {
        user,
        setUser,
        loading,
        handleLogout,
        handleEmailPasswordLogin,
        handleRegister
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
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