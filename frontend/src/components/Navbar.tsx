import { AppBar, Box, Button, Container, IconButton, InputAdornment, TextField, Toolbar, Typography } from '@mui/material'
import { useAuth } from '../contexts/AuthContext'
import { useTranslation } from 'react-i18next';
import PublicIcon from '@mui/icons-material/Public';
import SearchIcon from '@mui/icons-material/Search';
import InboxIcon from '@mui/icons-material/Inbox';
import NotificationsIcon from '@mui/icons-material/Notifications';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { Link } from 'react-router-dom';

export default function Navbar() {

    const authContext = useAuth()
    const { t } = useTranslation();

    return (
        <AppBar position='fixed' sx={{ backgroundColor: "primary.main", color: "primary.contrastText" }}>
            <Container maxWidth='xl'>
                <Toolbar disableGutters>
                    {authContext.user ?
                        <>
                            <IconButton
                                color="inherit"
                                edge="start"
                                component={Link}
                                to="/"
                            >
                                <PublicIcon />
                                <Typography variant="h6" sx={{ marginLeft: 1 }}>
                                    {t('title')}
                                </Typography>
                            </IconButton>


                            <Box sx={{ flexGrow: 1 }} />

                            <TextField
                                placeholder={t('navbar.search')}
                                size="small"
                                sx={{
                                    width: "40%",
                                    backgroundColor: "primary",
                                    borderRadius: 1,
                                    "& .MuiOutlinedInput-root": {
                                        "& fieldset": {
                                            borderColor: "black", // Border color
                                        },
                                        "&:hover fieldset": {
                                            borderColor: "black", // Border color on hover
                                        },
                                        "&.Mui-focused fieldset": {
                                            borderColor: "black", // Border color when focused
                                        },
                                        color: "black", // Text color
                                    },
                                    "& .MuiInputBase-input": {
                                        color: "black", // Text color inside the input
                                    },
                                }}
                                slotProps={{
                                    input: {
                                        startAdornment: <InputAdornment position="start">
                                            <SearchIcon sx={{ color: "black" }} />
                                        </InputAdornment>,
                                    },
                                }}
                            />

                            <Box sx={{ flexGrow: 1 }} />

                            <IconButton color="inherit">
                                <InboxIcon />
                            </IconButton>
                            <IconButton color="inherit">
                                <NotificationsIcon />
                            </IconButton>
                            <IconButton
                                color="inherit"
                                component={Link}
                                to="/profile"
                            >
                                <AccountCircleIcon />
                            </IconButton>
                            <Button
                                color="inherit"
                                onClick={authContext.handleLogout}
                            >
                                {t('navbar.logout')}
                            </Button>
                        </>
                        :
                        <>
                            <IconButton
                                edge="start"
                                color="inherit"
                                aria-label="menu"
                                component={Link}
                                to="/"
                            >
                                <PublicIcon />
                            </IconButton>

                            <Box sx={{ flexGrow: 1 }} />

                            <Button
                                color='inherit'
                                component={Link}
                                to="/"
                            >

                                <Typography
                                    variant="h4"
                                    noWrap

                                    sx={{
                                        textAlign: "center",
                                        flexGrow: 1,
                                        color: "inherit",
                                        fontWeight: 500,
                                    }}
                                >
                                    {t('title')}
                                </Typography>
                            </Button>

                            <Box sx={{ flexGrow: 1 }} />
                        </>
                    }
                </Toolbar>
            </Container>
        </AppBar>
    )
}
