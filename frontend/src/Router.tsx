import { createBrowserRouter } from "react-router-dom";
import Feed from "src/features/Feed";
import Error from "src/features/Error.tsx";
import Login from "src/features/Login.tsx";
import UserProfile from "src/features/profile/UserProfile";
import Register from "src/features/register/Register.tsx";
import ProtectedRoute from "src/components/ProtectedRoute.tsx";
import MainLayout from "src/features/layouts/MainLayout.tsx";
import ThreeColumnLayout from "src/features/layouts/ThreeColumnLayout.tsx";
import RightColumn from "src/features/layouts/RightColumn.tsx";
import LeftColumn from "src/features/layouts/LeftColumn.tsx";
import ProjectForm from "src/features/projects/create/ProjectForm.tsx";
import ProjectView from "src/features/projects/view/ProjectView.tsx";
import SavedPosts from "src/features/posts/saved/SavedPosts";
import Verify from "src/features/Verify";
import Password from "src/features/Password";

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
                            centerContent={<Feed />}
                            rightContent={<RightColumn></RightColumn>}
                        />
                    </ProtectedRoute>

            },
            {
                path: "/saved",
                element:
                    <ProtectedRoute>
                        <ThreeColumnLayout
                            leftContent={<LeftColumn />}
                            centerContent={<SavedPosts />}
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
                children: [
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
                        path: "/profile/:userId",
                        element:
                            <ProtectedRoute>
                                <ThreeColumnLayout
                                    leftContent={<LeftColumn />}
                                    centerContent={<UserProfile />}
                                    rightContent={<RightColumn />}
                                />
                            </ProtectedRoute>
                    }
                ]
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
                path: "/verify",
                Component: Verify
            },
            {
                path: "/password",
                Component: Password
            },
            {
                path: "*",
                Component: Error
            }
        ]
    }
])

export default router;