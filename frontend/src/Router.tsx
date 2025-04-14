import { createBrowserRouter } from "react-router-dom";
import App from "./features/App.tsx";
import Error from "./features/Error.tsx";
import Login from "./features/Login.tsx";
import UserProfile from "./features/UserProfile.tsx";
import Register from "./features/Register.tsx";
import ProtectedRoute from "./components/ProtectedRoute.tsx";
import MainLayout from "./features/layouts/MainLayout.tsx";
import ThreeColumnLayout from "./features/layouts/ThreeColumnLayout.tsx";
import RightColumn from "./features/layouts/RightColumn.tsx";
import LeftColumn from "./features/layouts/LeftColumn.tsx";
import Test from "./features/Test.tsx";
import ProjectForm from "./features/projects/create/ProjectForm.tsx";
import ProjectView from "./features/projects/view/ProjectView.tsx";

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
                            rightContent={<RightColumn></RightColumn>}
                        />
                    </ProtectedRoute>

            },
            {
                path: "/project",
                children: [
                    {
                        path: "/project",
                        element:
                            <ProtectedRoute>
                                <ThreeColumnLayout
                                    leftContent={<LeftColumn />}
                                    centerContent={<ProjectForm />}
                                    rightContent={<RightColumn />}
                                />
                            </ProtectedRoute>
                    },
                    {
                        path: "/project/:projectId",
                        element:
                            <ProtectedRoute>
                                <ThreeColumnLayout
                                    leftContent={<LeftColumn />}
                                    centerContent={<ProjectView />}
                                    rightContent={<RightColumn />}
                                />
                            </ProtectedRoute>
                    }
                ]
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