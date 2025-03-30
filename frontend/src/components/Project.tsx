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

  return (
    <div>
      Project
      <Button onClick={handleCreateProject}>Create Project</Button>
      <Button onClick={handleGetProject}>Get Project</Button>
    </div>
  )
}
