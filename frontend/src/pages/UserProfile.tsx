import { useAuth } from '../contexts/AuthContext';

export default function UserProfile() {

    const authContext = useAuth()

    return (
        <div>Welcome {authContext.user?.name}</div>
    )

}