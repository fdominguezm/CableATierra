import { Button } from '@mui/material';
import { useUserService } from '../services/useUserService'
import { ProjectCreateForm, useProjectService } from "../services/useProjectService"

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

    const projectService = useProjectService();

    const form: ProjectCreateForm = {
      title: "Titulo",
      content: "Contenido",
      currency: "USD",
      minAmount: 500,
      maxAmount: 1000
    }
  
    const handleCreateProject = () => { projectService.createProject(form) }
    const handleGetProject = () => { projectService.getProject(1) }
    const handleAddMembers = () => { projectService.addProjectMembers(1, [2, 3, 4]) }
    const handleGetProjectMembers = () => { projectService.getProjectMembers(1) }
    const handleGetProjectPending = () => { projectService.getProjectPendingMembers(1) }
    const handleGetProjectRejected = () => { projectService.getProjectRejectedMembers(1) }
    const handleAcceptMember = () => { projectService.acceptProjectMember(1) }
    const handleRejectMember = () => { projectService.rejectProjectMember(1) }
    const handleFollowProject = () => { projectService.followProject(1) }
    const handleGetProjectFollowers = () => { projectService.getProjectFollowers(1) }
    const handleGetProjects = () => { projectService.getProjects() }
    const handleGetPendingProjects = () => { projectService.getPendingProjects() }
    const handleGetMemberProjects = () => { projectService.getMemberProjects() }
    const handleGetFollowingProjects = () => { projectService.getFollowingProjects() }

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
            Project
            <Button onClick={handleCreateProject}>Create Project</Button>
            <Button onClick={handleGetProject}>Get Project</Button>
            <Button onClick={handleAddMembers}>Add Members</Button>
            <Button onClick={handleGetProjectMembers}>Get Members</Button>
            <Button onClick={handleGetProjectPending}>Get Pending</Button>
            <Button onClick={handleGetProjectRejected}>Get Rejected</Button>
            <Button onClick={handleAcceptMember}>Accept</Button>
            <Button onClick={handleRejectMember}>Reject</Button>
            <Button onClick={handleFollowProject}>Follow</Button>
            <Button onClick={handleGetProjectFollowers}>Get Followers</Button>
            <Button onClick={handleGetProjects}>Get Projects</Button>
            <Button onClick={handleGetPendingProjects}>Get My Pending Projects</Button>
            <Button onClick={handleGetMemberProjects}>Get My Member Projects</Button>
            <Button onClick={handleGetFollowingProjects}>Get My Following Projects</Button>
        </div>
    )
}
