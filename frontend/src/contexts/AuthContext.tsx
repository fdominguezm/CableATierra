import React, { createContext, useContext, useEffect, useState } from 'react';
import User from '../models/User';
import api from '../contexts/api'

interface AuthContextType {
    user: User | null;
    setUser: React.Dispatch<React.SetStateAction<User | null>>;
    loading: boolean;
    handleLogout: () => Promise<void>;
    handleEmailPasswordLogin: (email: string, password: string) => Promise<void>;
    handleRegister: (email: string, name: string, password: string, repeatPassword: string, image: File) => Promise<void>;
    uploadProfilePicture: (image: File) => Promise<void>;
    handleEditProfile: (name: string, password?: string, newPassword?: string, repeatNewPassword?: string) => Promise<void>;
    handleVerify: (token: string) => Promise<void>;
    handleResend: (email: string) => Promise<void>;
    handleResetPassword: (token: string, password: string, repeatPassword: string) => Promise<void>;
    handleForgotPassword: (email: string) => Promise<void>;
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
            .catch((err) => {
                setUser(null)
                throw err
            })
    };

    const handleVerify = async (token: string): Promise<void> => {
        await api.post(`/auth/email/verify?token=${token}`)
            .then((response) => {
                setUser(response.data)
            })
            .catch((err) => {
                setUser(null)
                throw err
            })
    };

    const handleResend = async (email: string): Promise<void> => {
        await api.post(`/auth/email/resend`, {
            email
        })
    };

    const handleResetPassword = async (token: string, password: string, repeatPassword: string): Promise<void> => {
        await api.post(`/auth/password/reset`, {
            token,
            password,
            repeatPassword
        })
    };

    const handleForgotPassword = async (email: string): Promise<void> => {
        await api.post(`/auth/password/forgot`, {
            email
        })
    };


    const handleRegister = async (email: string, name: string, password: string, repeatPassword: string, image: File): Promise<void> => {
        const formData = new FormData();
        formData.append("email", email);
        formData.append("name", name);
        formData.append("password", password);
        formData.append("repeatPassword", repeatPassword);
        if (image) {
            formData.append("image", image);
        }

        const response = await api.post("/auth/register", formData, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        });
        setUser(response.data)
    };

    const uploadProfilePicture = async (image: File): Promise<void> => {
        const formData = new FormData();
        formData.append("image", image);

        const response = await api.post(`/users/picture`, formData, {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        });
        setUser(response.data)
    };

    const handleEditProfile = async (name: string, password?: string, newPassword?: string, repeatNewPassword?: string): Promise<void> => {


        const response = await api.put('/users/me', {
            name,
            password,
            newPassword,
            repeatNewPassword
        })
        setUser(response.data)
    }

    const value: AuthContextType = {
        user,
        setUser,
        loading,
        handleLogout,
        handleEmailPasswordLogin,
        handleRegister,
        uploadProfilePicture,
        handleEditProfile,
        handleVerify,
        handleResend,
        handleForgotPassword,
        handleResetPassword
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