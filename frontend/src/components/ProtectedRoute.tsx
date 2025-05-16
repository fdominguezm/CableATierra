import React from 'react'
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

type ProtectedRouteProps = {
    children: React.ReactNode;
};

export default function ProtectedRoute({
    children,
}: ProtectedRouteProps) {

    // const location = useLocation();
    const authContext = useAuth();

    if (authContext.user) {
        return <>{children}</>;
    } else {
        // return <Navigate to="/login" state={{ redirectTo: location }} />;
        return <Navigate to="/login" />;
    }
}
