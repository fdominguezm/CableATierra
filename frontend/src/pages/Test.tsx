import { Button } from '@mui/material';
import { useUserService } from '../services/useUserService'

export default function Test() {
    const userService = useUserService();

    const handleGetMe = () => { userService.getUserMe() }
    const handleGetId = () => { userService.getUserById(2) }
    const handleGetEmail = () => { userService.getUserByEmail('gelewaut@itba.edu.ar') }
    const handleSearchName = () => { userService.searchUser('us', 1, 10) }
    const handleGetFollowers = () => { userService.getFollowers(1) }
    const handleSearchFollowers = () => { userService.searchFollowers(1, 'Us') }
    const handleGetFollowing = () => { userService.getFollowing(1) }
    const handleSearchFollowing = () => { userService.searchFollowing(1, 'Us') }
    const handleGetFriends = () => { userService.getFriends(1) }
    const handleSearchFriends = () => { userService.searchFriends(1, 'Us') }
    const handleFollow = () => { userService.follow(6) }

    return (
        <div>
            Test
            <Button onClick={handleGetMe}>Get Me</Button>
            <Button onClick={handleGetId}>Get ID</Button>
            <Button onClick={handleGetEmail}>Get Email</Button>
            <Button onClick={handleSearchName}>Search Name</Button>
            <Button onClick={handleGetFollowers}>Get Followers</Button>
            <Button onClick={handleSearchFollowers}>Search Followers</Button>
            <Button onClick={handleGetFollowing}>Get Following</Button>
            <Button onClick={handleSearchFollowing}>Search Following</Button>
            <Button onClick={handleGetFriends}>Get Friends</Button>
            <Button onClick={handleSearchFriends}>Search Friends</Button>
            <Button onClick={handleFollow}>Follow</Button>
        </div>
    )
}
