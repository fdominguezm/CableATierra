import {createBrowserRouter} from "react-router-dom";
import App from "./pages/App.tsx";
import Error from "./pages/Error.tsx";
import Login from "./pages/Login.tsx";
import UserProfile from "./pages/UserProfile.tsx";


const router = createBrowserRouter([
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
        Component: UserProfile
    },
    {
        path: "*",
        Component: Error
    }
])

export default router;