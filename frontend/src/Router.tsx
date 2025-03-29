import { createBrowserRouter } from "react-router-dom";
import App from "./pages/App.tsx";
import Error from "./pages/Error.tsx";
import Login from "./pages/Login.tsx";
import UserProfile from "./pages/UserProfile.tsx";
import Register from "./pages/Register.tsx";
import ProtectedRoute from "./components/ProtectedRoute.tsx";
import MainLayout from "./pages/MainLayout.tsx";
import Project from "./components/Project.tsx";
import ThreeColumnLayout from "./pages/ThreeColumnLayout.tsx";
import RightColumn from "./components/RightColumn.tsx";
import LeftColumn from "./components/LeftColumn.tsx";
import Test from "./pages/Test.tsx";

const router = createBrowserRouter([
    {
        path: "/",
        Component: MainLayout,
        children: [
            {
                path: "/",
                element:
                    <ProtectedRoute>
                        <ThreeColumnLayout
                            leftContent={<LeftColumn />}
                            centerContent={<App />}
                            rightContent={<RightColumn />}
                        />
                    </ProtectedRoute>

            },
            {
                path: "/project",
                element:
                    <ProtectedRoute>
                        <ThreeColumnLayout
                            leftContent={<LeftColumn />}
                            centerContent={<Project />}
                            rightContent={<RightColumn />}
                        />
                    </ProtectedRoute>

            },
            {
                path: "/profile",
                element:
                    <ProtectedRoute>
                        <ThreeColumnLayout
                            leftContent={<LeftColumn />}
                            centerContent={<UserProfile />}
                            rightContent={<RightColumn />}
                        />
                    </ProtectedRoute>
            },
            {
                path: "/test",
                element:
                    <ProtectedRoute>
                        <Test />
                    </ProtectedRoute>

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
                path: "*",
                Component: Error
            }
        ]
    }
])

export default router;