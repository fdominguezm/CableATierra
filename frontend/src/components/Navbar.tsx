import { AppBar, Container, Toolbar } from '@mui/material'
import { useAuth } from '../contexts/AuthContext'

export default function Navbar() {

    const authContext = useAuth()

    return (
        <AppBar position='fixed'>
            <Container maxWidth='xl'>
                <Toolbar disableGutters>
                    {authContext.user ?
                        <div>Welcome, {authContext.user.name}</div>
                        :
                        <div>Login</div>}
                </Toolbar>
            </Container>
        </AppBar>
    )
}
