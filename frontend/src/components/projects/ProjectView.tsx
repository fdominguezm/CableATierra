import { useState } from "react"
import {
  Box,
  Paper,
  Typography
} from "@mui/material"
import Project from "../../models/Project"
import ProgressBar from "./ProgressBar"



const projectData: Project = {
  id: 1,
  title: "Project Title",
  content: "This is the content",
  currency: "ARS",
  minAmount: 10,
  maxAmount: 20,
  titleImage: null,
  creatorId: 1,
  // id: 1,
  // title: "Diseño de Interiores Moderno",
  // content:
  //   "Proyecto de renovación de espacios interiores con un enfoque minimalista y funcional, utilizando materiales sostenibles y diseños ergonómicos.",
  // titleImage: "/placeholder.svg?height=500&width=800",
  // minAmount: 50000,
  // maxAmount: 150000,
  // currency: "ARS",
  // members: [
  //   { id: 1, name: "Ana García", avatar: "/placeholder.svg?height=40&width=40" },
  //   { id: 3, name: "María Rodríguez", avatar: "/placeholder.svg?height=40&width=40" },
  //   { id: 4, name: "Juan Pérez", avatar: "/placeholder.svg?height=40&width=40" },
  // ],
  // additionalImages: [
  //   "/placeholder.svg?height=300&width=400",
  //   "/placeholder.svg?height=300&width=400",
  //   "/placeholder.svg?height=300&width=400",
  //   "/placeholder.svg?height=300&width=400",
  // ],
  // createdAt: "2023-09-15T14:30:00Z",
}

export default function ProjectView() {

  const [mainImagePreview, setMainImagePreview] = useState<string | null>(null)


  const handleMainImageChange = () => {
    // Clear previous preview
    if (mainImagePreview) {
      URL.revokeObjectURL(mainImagePreview)
    }

    // Create new preview if file exists
    if (projectData.titleImage) {
      const objectUrl = URL.createObjectURL(projectData.titleImage)
      setMainImagePreview(objectUrl)
    } else {
      setMainImagePreview(null)
    }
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
            cursor: "pointer",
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
            {projectData.title}
          </Typography>
        </Box>

        {/* Progress Bar */}
        <ProgressBar
          currentAmount={100}
          minAmount={200}
          maxAmount={2000}

        />

      </Paper>

      <Typography sx={{ p: 2 }}>
        {projectData.content}
      </Typography>

    </>

  )
}
