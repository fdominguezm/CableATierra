import { createBrowserRouter } from "react-router-dom";
import App from "./pages/App.tsx";
import Error from "./pages/Error.tsx";
import Login from "./pages/Login.tsx";
import UserProfile from "./pages/UserProfile.tsx";
import Register from "./pages/Register.tsx";
import ProtectedRoute from "./components/ProtectedRoute.tsx";
import MainLayout from "./pages/MainLayout.tsx";


const router = createBrowserRouter([
    {
        path: "/",
        Component: MainLayout,
        children: [
            {
                path: "/",
                element: <ProtectedRoute><App/></ProtectedRoute>
            },
            {
                path: "/login",
                Component: Login
            },
            {
                path: "/register",
                Component: Register
            },
            {
                path: "/profile",
                element: <ProtectedRoute><UserProfile/></ProtectedRoute>
            },
            {
                path: "*",
                Component: Error
            }
        ]
    }
])

export default router;