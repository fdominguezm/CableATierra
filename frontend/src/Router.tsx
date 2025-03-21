import {createBrowserRouter} from "react-router-dom";
import App from "./pages/App.tsx";
import Error from "./pages/Error.tsx";


const router = createBrowserRouter([
    {
        path: "/",
        element: <App/>
    },
    {
        path: "*",
        element: <Error/>
    }
])

export default router;