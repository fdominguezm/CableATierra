import { useAuth } from '../contexts/AuthContext';
import React, { useEffect } from 'react';
import axios from 'axios';


const UserProfile: React.FC = () => {
    const { user, setUser, loading, logout, isLoggedIn, setIsLoggedIn } = useAuth();

    useEffect(() => {
        // Check if user is already logged in (for OAuth2 or session)
        axios.get('http://localhost:8080/users/me', { withCredentials: true })
            .then(response => {
                setUser(response.data);
                setIsLoggedIn(true)
            })
            .catch(() => {
                setUser(null);
                setIsLoggedIn(false)
            });
    }, [isLoggedIn]);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (!user) {
        return <div>Please log in</div>;
    }

    return (
        <div>
            <h1>Welcome, {user.email}</h1>
            <button onClick={logout}>Logout</button>
        </div>
    );
};

export default UserProfile;