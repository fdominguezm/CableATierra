import { useState } from "react";
import { Typography, Button, Container, TextField, Box } from "@mui/material";
import axios from 'axios';
import { useAuth } from "../contexts/AuthContext";

const api = axios.create({
    baseURL: 'http://localhost:8080', // Your Spring backend URL
    withCredentials: true, // Important for session cookies
});

function App() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const authContext = useAuth();

    const initiateOAuthLogin = () => {
        window.location.href = `http://localhost:8080/oauth2/authorization/google`;
    };
    

    const handleEmailPasswordLogin = async () => {
        await authContext.handleEmailPasswordLogin(email, password)
    };

    const getUserInfo = async () => {
        try {
            const response = await api.get('/users/me');
            console.log('User info:', response.data);
            // Handle user info response
        } catch (error) {
            console.error('Error fetching user info:', error);
            // Handle error (e.g., show unauthorized message)
        }
    };

    const handleLogout = async () => {
        await authContext.handleLogout()
    };

    const handleRegister = async () => {
        await authContext.handleRegister('user1@user.com', 'User 1', '12345678', '12345678')
    };

    return (
        <Container maxWidth="sm">
            <Typography variant="h1" sx={{ mb: 4 }}>App</Typography>

            <Box sx={{ mb: 2 }}>
                <TextField
                    fullWidth
                    label="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    sx={{ mb: 2 }}
                />
                <TextField
                    fullWidth
                    label="Password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    sx={{ mb: 2 }}
                />
                <Button
                    variant="contained"
                    onClick={handleEmailPasswordLogin}
                    fullWidth
                    sx={{ mb: 2 }}
                >
                    Email Login
                </Button>
            </Box>

            <Button
                variant="contained"
                onClick={initiateOAuthLogin}
                fullWidth
                sx={{ mb: 2 }}
            >
                Google Login
            </Button>

            <Button
                variant="outlined"
                onClick={getUserInfo}
                fullWidth
            >
                Get My Info
            </Button>
            <Button
                variant="contained"
                onClick={handleLogout}
                fullWidth
                sx={{ mb: 2 }}
            >
                Logout
            </Button>
            <Button
                variant="contained"
                onClick={handleRegister}
                fullWidth
                sx={{ mb: 2 }}
            >
                Register
            </Button>
        </Container>
    );
}

export default App;