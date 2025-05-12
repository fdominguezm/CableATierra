import { AppBar, Box, Button, Container, IconButton, InputAdornment, Menu, MenuItem, TextField, Toolbar, Typography } from '@mui/material'
import { useAuth } from '../contexts/AuthContext'
import { useTranslation } from 'react-i18next';
import PublicIcon from '@mui/icons-material/Public';
import SearchIcon from '@mui/icons-material/Search';
import NotificationsIcon from '@mui/icons-material/Notifications';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import CatAvatar from 'src/components/design/CatAvatar';

export default function Navbar() {

    const authContext = useAuth();
    const { t } = useTranslation();
    const navigate = useNavigate();

    const [value, setValue] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = e.target;
        setValue(value);
    };

    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handleProfileClick = () => {
        navigate('/profile');
        handleMenuClose();
    };

    const handleLogoutClick = () => {
        authContext.handleLogout();
        handleMenuClose();
    };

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
                                value={value}
                                onChange={handleChange}
                                placeholder={t('navbar.search')}
                                size="small"
                                sx={{
                                    width: "40%",
                                    backgroundColor: "primary",
                                    borderRadius: 1,
                                    "& .MuiOutlinedInput-root": {
                                        "& fieldset": {
                                            borderColor: "black",
                                        },
                                        "&:hover fieldset": {
                                            borderColor: "black",
                                        },
                                        "&.Mui-focused fieldset": {
                                            borderColor: "black",
                                        },
                                        color: "black",
                                    },
                                    "& .MuiInputBase-input": {
                                        color: "black",
                                    },
                                }}
                                slotProps={{
                                    input: {
                                        startAdornment: <InputAdornment position="start">
                                            <SearchIcon sx={{ color: "black" }} />
                                        </InputAdornment>,
                                    },
                                }}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        if (value.trim() == "") {
                                            navigate("/")
                                        } else {
                                            navigate("/?search="+value.trim())
                                        }
                                    }
                                }}
                            />

                            <Box sx={{ flexGrow: 1 }} />
                            <IconButton color="inherit">
                                <NotificationsIcon />
                            </IconButton>


                            <IconButton
                                color="inherit"
                                onClick={handleMenuOpen}
                            >
                                <CatAvatar src={authContext.user.profilePicture} />
                            </IconButton>
                            <Menu
                                anchorEl={anchorEl}
                                open={open}
                                onClose={handleMenuClose}
                                anchorOrigin={{
                                    vertical: 'bottom',
                                    horizontal: 'right',
                                }}
                                transformOrigin={{
                                    vertical: 'top',
                                    horizontal: 'right',
                                }}
                            >
                                <MenuItem onClick={handleProfileClick}>{t('navbar.profile')}</MenuItem>
                                <MenuItem onClick={handleLogoutClick}>{t('navbar.logout')}</MenuItem>
                            </Menu>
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
    );
}
