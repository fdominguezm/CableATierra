import { useEffect, useState } from "react"
import {
  Avatar,
  Box,
  Chip,
  Paper,
  Typography
} from "@mui/material"
import ProgressBar from "./ProgressBar"
import { useParams } from "react-router-dom"
import { useQuery } from "@tanstack/react-query"
import { useProjectService } from "../../services/useProjectService"
import LoadingComponent from "../LoadingComponent"
import ErrorComponent from "../ErrorComponent"
import { useUserService } from "../../services/useUserService"
import { useTranslation } from "react-i18next"
import ImageBox from "../ImageBox"


export default function ProjectView() {

  const projectService = useProjectService();
  const userService = useUserService();

  const { t } = useTranslation();

  const { projectId } = useParams();

  const [mainImagePreview, setMainImagePreview] = useState<string | null>(null)

  const { data: projectData, isLoading, isError } = useQuery({
    queryFn: async () => {
      return await projectService.getProject(Number(projectId))
    },
    queryKey: ["project", projectId]
  })

  useEffect(() => {
    if (!projectData?.titleImage) {
      setMainImagePreview(null);
      return;
    }

    const base64 = projectData.titleImage;
    const mimeType = "image/jpeg"; // or "image/png", etc.
    const dataUrl = `data:${mimeType};base64,${base64}`;
    setMainImagePreview(dataUrl);
  }, [projectData?.titleImage]);

  const { data: creatorData } = useQuery({
    queryFn: async () => {
      return await userService.getUserById(projectData!.creatorId)
    },
    queryKey: ["user", projectData?.creatorId],
    enabled: !!projectData
  })

  const { data: membersData } = useQuery({
    queryFn: async () => {
      const response = await projectService.getProjectMembers(projectData!.creatorId)
      return response.content
    },
    queryKey: ["project", "members", projectData?.id],
    enabled: !!projectData
  })

  const { data: imagesData } = useQuery({
    queryFn: async () => {
      return (await projectService.getProjectImages(projectData!.id)).content
    },
    queryKey: ["project", "images", projectData?.id],
    enabled: !!projectData
  })

  if (isLoading) {
    return <LoadingComponent />
  }

  if (isError) {
    return <ErrorComponent />
  }

  return (
    <>
      <Paper
        elevation={1}
        sx={{
          mx: "auto",
          borderRadius: 2,
          overflow: "hidden",
          boxShadow: "0 1px 3px rgba(0,0,0,0.12)",
        }}
      >
        <Box
          sx={{
            position: "relative",
            height: 200,
            width: "100%",
            bgcolor: "#e0e0e0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {mainImagePreview &&
            <Box
              component="img"
              src={mainImagePreview}
              alt="Preview"
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          }
        </Box>

        <Box
          sx={{
            mt: 2,
            ml: 2,
            width: "100%",
            display: "flex",
            alignItems: "center",
            position: "relative",
          }}
        >
          <Typography sx={{ ml: 2 }}>
            {projectData?.title}
          </Typography>
        </Box>

        {/* Progress Bar */}
        <ProgressBar
          currentAmount={100}
          minAmount={projectData!.minAmount}
          maxAmount={projectData!.maxAmount}
        />

      </Paper>

      <Typography sx={{ p: 2 }}>
        {projectData?.content}
      </Typography>

      <Box sx={{ ml: 2, mb: 2 }}>
        <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", mb: 1 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
            {t('project.view.members')}:
          </Typography>
          {!!creatorData &&
            <Box sx={{ ml: 1 }}>
              <Chip
                key={creatorData.id}
                avatar={
                  <Avatar src={"/placeholder.svg?height=40&width=40"} alt={creatorData.name.charAt(0)} sx={{ bgcolor: "#e0e0e0" }}>
                    {creatorData.name.charAt(0)}
                  </Avatar>
                }
                label={creatorData.name}
                sx={{ borderRadius: 4, color: 'black' }}
                color="primary"
                variant="outlined"
              />
            </Box>
          }
          {membersData?.map((member) => (
            <Box sx={{ ml: 1 }} key={member.id}>
              <Chip
                key={member.id}
                avatar={
                  <Avatar src={"/placeholder.svg?height=40&width=40"} alt={member.name.charAt(0)} sx={{ bgcolor: "#e0e0e0" }}>
                    {member.name.charAt(0)}
                  </Avatar>
                }
                label={member.name}
                sx={{ borderRadius: 4, color: 'black' }}
                color="primary"
                variant="outlined"
              />
            </Box>
          ))}
        </Box>
      </Box>

      <Box sx={{ ml: 2, mb: 2, display: "flex" }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
          {t('project.view.amounts')}:
        </Typography>
        <Box sx={{ ml: 2 }}>
          <Chip
            label={projectData?.minAmount}
            color="primary"
            variant="outlined"
            sx={{ color: 'black' }}
          />
        </Box>
        <Typography variant="subtitle1" sx={{ ml: 2, fontWeight: 500 }}>
          -
        </Typography>
        <Box sx={{ ml: 2 }}>
          <Chip
            label={projectData?.maxAmount}
            color="primary"
            variant="outlined"
            sx={{ color: 'black' }}
          />
        </Box>
        <Box sx={{ ml: 2 }}>
          <Chip
            label={projectData?.currency}
            color="primary"
            variant="outlined"
            sx={{ color: 'black' }}
          />
        </Box>
      </Box>

      <Box sx={{ ml: 2 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 500, mb: 1 }}>
          {t('project.view.images')}:
        </Typography>

        <Box display="flex">
          {imagesData?.map((value) => (
            <ImageBox
              key={value}
              imageId={value}
              sx={{
                width: 120,
                height: 120,
                bgcolor: "#e0e0e0",
                borderRadius: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                mr: 2
              }}
            />
          ))
          }
        </Box>
      </Box>
    </>

  )
}
