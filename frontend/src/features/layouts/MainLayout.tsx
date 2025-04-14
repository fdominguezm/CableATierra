import Navbar from "../../components/Navbar";
import { Outlet } from "react-router-dom";
import { Toolbar } from "@mui/material";

export default function MainLayout() {
    return (
        <>
            <Navbar />
            <Toolbar />
            <Outlet />
        </>
    );
}