import React from 'react';
import ReactDOM from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from '@mui/material/CssBaseline';
import { RouterProvider } from "react-router-dom";
import router from "./Router.tsx";
import "./i18n";
import {AuthProvider} from "./contexts/AuthContext.tsx";

const queryClient = new QueryClient();

const AppWithTheme = () => {
    // const initialMode = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    // const [themeMode, setThemeMode] = React.useState<'dark' | 'light'>(initialMode);

    // React.useEffect(() => {
    //     // Update the <html> class and styles dynamically
    //     const updateTheme = () => {
    //         const isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    //         const newMode = isDarkMode ? 'dark' : 'light';
    //         setThemeMode(newMode);

    //         // Update <html> classes
    //         document.documentElement.classList.remove('dark', 'light');
    //         document.documentElement.classList.add(newMode);

    //         // Update inline styles for immediate visual effect
    //         document.documentElement.style.backgroundColor = isDarkMode ? '#121212' : '#f5f5f5';
    //         document.documentElement.style.color = isDarkMode ? '#ffffff' : '#000000';
    //     };

    //     // Listen to system theme changes
    //     const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    //     mediaQuery.addEventListener('change', updateTheme);

    //     // Initial theme application
    //     updateTheme();

    //     // Cleanup event listener on unmount
    //     return () => mediaQuery.removeEventListener('change', updateTheme);
    // }, []);

    const themeMode = 'light'
    const theme = React.useMemo(
        () =>
            createTheme({
                palette: {
                    mode: themeMode,
                    primary: { main: '#FFA07A', contrastText: "#ffffff" },
                    secondary: { main: '#121212' },
                    background: { default: '#ffffff', paper: '#ffffff' },
                    text: { primary: '#000000', secondary: '#FFA07A' }
                }
                // palette: {
                //     mode: themeMode,
                //     ...(themeMode === 'dark'
                //         ? {
                //             primary: { main: '#FFA07A', contrastText: '#000000' },
                //             secondary: { main: '#ffffff' },
                //             background: { default: '#121212', paper: '#1d1d1d' },
                //             text: { primary: '#ffffff', secondary: '#FFA07A' },
                //         }
                //         : {
                //             primary: { main: '#FFA07A', contrastText: "ffffff" },
                //             secondary: { main: '#121212' },
                //             background: { default: '#f5f5f5', paper: '#ffffff' },
                //             text: { primary: '#000000', secondary: '#FFA07A' },
                //         }),
                // },
                // components: {
                //     MuiButton: {
                //         styleOverrides: {
                //             root: {
                //                 borderRadius: 8,
                //                 textTransform: 'none',
                //             },
                //         },
                //     },
                // },
                // typography: {
                //     fontFamily: 'Roboto, Arial, sans-serif',
                //     h1: {
                //         fontSize: '2rem',
                //     },
                // },
            }),
        [themeMode]
    );

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <RouterProvider router={router} />
        </ThemeProvider>
    );
};

ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
        <QueryClientProvider client={queryClient}>
            <AuthProvider>
                <AppWithTheme />
            </AuthProvider>
        </QueryClientProvider>
    </React.StrictMode>,
);
