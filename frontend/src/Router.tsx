import { createBrowserRouter } from "react-router-dom";
import App from "./pages/App.tsx";
import Error from "./pages/Error.tsx";
import Login from "./pages/Login.tsx";
import UserProfile from "./pages/UserProfile.tsx";
import MainLayout from "./pages/MainLayout.tsx";
import ProtectedRoute from "./components/ProtectedRoute.tsx";


const router = createBrowserRouter([
    {
        path: "/",
        Component: MainLayout,
        children: [
            {
                path: "/",
                Component: App
            },
            {
                path: "/login",
                Component: Login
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
    },
])

export default router;