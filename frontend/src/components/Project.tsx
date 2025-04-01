import { Button } from "@mui/material";
import { ProjectForm, useProjectService } from "../services/useProjectService"

export default function Project() {

  const projectService = useProjectService();

  const form: ProjectForm = {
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


  return (
    <div>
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
    </div>
  )
}
