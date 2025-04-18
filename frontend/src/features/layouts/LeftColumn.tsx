import {
  Avatar,
  Box,
  Button,
  Collapse,
  Divider,
  Fab,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  useTheme,
  Modal,
  ListItem,
  Pagination,
  Card,
  CardContent,
  IconButton,
} from "@mui/material";
import {
  ExpandLess,
  ExpandMore,
  Folder,
  Bookmark,
  PostAdd,
  FilterList,
  Add,
  Groups,
  Close,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useAuth } from "src/contexts/AuthContext";
import { useQuery } from "@tanstack/react-query";
import PostForm from "src/features/posts/create/PostForm"; // Asegurate que esté bien importado
import { useProjectService } from "src/services/useProjectService";
import LoadingComponent from "src/components/LoadingComponent";
import ErrorComponent from "src/components/ErrorComponent";
import { useLocation } from "react-router-dom";
import ArrowBackIcon from "@mui/icons-material/ArrowBack"; // ícono para "Back"


export default function LeftColumn() {
  const navigate = useNavigate();
  const [openProjects, setOpenProjects] = useState(false);
  const [openCollabs, setOpenCollabs] = useState(false);
  const [openPostModal, setOpenPostModal] = useState(false);
  const { t } = useTranslation();
  const { user } = useAuth();
  const theme = useTheme();
  const projectService = useProjectService();
  const [projectsPage, setProjectsPage] = useState(1);
  const [projectsTotalPages, setProjectsTotalPages] = useState(1);

  const handleOpenPostModal = () => setOpenPostModal(true);
  const handleClosePostModal = () => setOpenPostModal(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/";


  const { data: projects, isLoading: isProjectsLoading, isError: isProjectError, } = useQuery({
    queryFn: () =>
      projectService.getProjects(projectsPage),
    queryKey: ["projects", projectsPage],
    enabled: !!user,
  });

  useEffect(() => {
    if (projects) {
      setProjectsTotalPages(projects.totalPages);
    }
  }, [projects]);

  if (isProjectsLoading) {
    return <LoadingComponent message={t("loading")} />;
  }

  if (isProjectError) {
    return <ErrorComponent message={t("error")} goBackTo={"/"} />;
  }

  return (
    <Box
      sx={{

        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        p: 2,
        pt: 8,
        maxWidth: 500,
        position: "relative",
      }}
    >
      {!isHomePage && (
        <Box
          sx={{
            position: "absolute",
            top: 16,
            left: 16,
            zIndex: 1200,
          }}
        >
          <Button
            variant="contained"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate("/")}
            sx={{
              backgroundColor: theme.palette.primary.main,
              color: theme.palette.primary.contrastText,
              "&:hover": {
                backgroundColor: theme.palette.primary.dark,
              },
            }}
          >
            {t("error.back")}
          </Button>
        </Box>
      )}


      <Card
        variant="outlined"
        sx={{
          borderRadius: 3,
          borderColor: theme.palette.primary.main,
          boxShadow: theme.shadows[3],
        }}
      >
        <CardContent>
          {/* User info */}
          <Box display="flex" alignItems="center" mb={3}>
            <Box
              sx={{ display: "flex", alignItems: "center", cursor: "pointer" }}
              onClick={() => navigate("/profile")} // Redirige a /profile al hacer clic
            >
              <Avatar
                src={`data:image/jpeg;base64,${user?.profilePicture}`}
                sx={{ width: 40, height: 40, mr: 2 }}
              />
              <Typography variant="subtitle1" fontWeight="medium">
                {user?.name}
              </Typography>
            </Box>
          </Box>


          <List component="nav" dense>
            {/* Mis Proyectos */}
            <ListItemButton onClick={() => setOpenProjects(!openProjects)}>
              <ListItemIcon>
                <Folder />
              </ListItemIcon>
              <ListItemText primary={t("leftColumn.myProjects")} />
              {openProjects ? <ExpandLess /> : <ExpandMore />}
            </ListItemButton>
            <Collapse in={openProjects} timeout="auto" unmountOnExit>
              <Divider
                sx={{
                  my: 2,
                  borderColor: theme.palette.primary.main,
                  boxShadow: theme.shadows[1], // o shadows[2] o shadows[3] si querés más intensidad
                }}
              />
              <Box
                sx={{
                  maxHeight: 200,
                  overflowY: "auto",
                  pr: 1, // para que el scroll no tape texto
                }}
              >
                <List component="div" disablePadding dense>

                  {projects?.content.length ? (
                    projects?.content.map((p) => (
                      <Box key={p.id}>
                        <ListItemButton sx={{ pl: 4, py: 0.5 }} onClick={() => navigate("/project/" + p.id)}>
                          <ListItemText
                            primaryTypographyProps={{ fontSize: 13 }}
                            primary={p.title}
                          />
                        </ListItemButton>
                      </Box>
                    ))
                  ) : (
                    <ListItemText
                      primary={t("leftColumn.noProjects")}
                      sx={{ pl: 4, color: "text.secondary", fontStyle: "italic" }}
                    />
                  )}
                </List>
              </Box>

              {projects?.content.length !== undefined && projects?.content.length > 0 && (
                <Box display="flex" justifyContent="center" mt={1}>

                  <Pagination
                    count={projectsTotalPages}
                    page={projectsPage}
                    onChange={(_, value) => setProjectsPage(value)}
                    size="small"
                    color="primary"
                  />
                </Box>
              )}
            </Collapse>

            {/* Mis Colaboraciones */}
            <ListItemButton onClick={() => setOpenCollabs(!openCollabs)}>
              <ListItemIcon>
                <Groups />
              </ListItemIcon>
              <ListItemText primary={t("leftColumn.collaborations")} />
              {openCollabs ? <ExpandLess /> : <ExpandMore />}
            </ListItemButton>
            {/* <Collapse in={openCollabs} timeout="auto" unmountOnExit>
              <Box
                sx={{
                  maxHeight: 200,
                  overflowY: "auto",
                  pr: 1, // para que el scroll no tape texto
                }}
              >
                <List component="div" disablePadding dense>
                  {collaborations?.content.length ? (
                    collaborations?.content.map((p) => (
                      <Box key={p.id}>
                        <ListItemButton sx={{ pl: 4, py: 0.5 }}>
                          <ListItemText
                            primaryTypographyProps={{ fontSize: 13 }}
                            primary={p.title}
                          />
                        </ListItemButton>
                        <Divider
                          sx={{
                            my: 1,
                            borderColor: theme.palette.primary.main,
                          }}
                        />
                      </Box>
                    ))
                  ) : (
                    <ListItemText
                      primary={t("leftColumn.noCollaborations")}
                      sx={{ pl: 4, color: "text.secondary", fontStyle: "italic" }}
                    />
                  )}
                </List>
              </Box>

              {collaborations?.content.length !== undefined && collaborations?.content.length > 0 && (
                <Box display="flex" justifyContent="center" mt={1}>
                  <Pagination
                    count={collaborationsTotalPages}
                    page={collaborationsPage}
                    onChange={(_, value) => setCollaborationsPage(value)}
                    size="small"
                    color="primary"
                  />
                </Box>
              )}
            </Collapse> */}

            {/* Guardados */}
            <ListItemButton onClick={() => navigate("/saved")}>
              <ListItemIcon>
                <Bookmark />
              </ListItemIcon>
              <ListItemText primary={t("leftColumn.saved")} />
            </ListItemButton>
          </List>

          <Divider
            sx={{
              my: 2,
              borderColor: theme.palette.primary.main,
              boxShadow: theme.shadows[1], // o shadows[2] o shadows[3] si querés más intensidad
            }}
          />

          {/* Publicar */}
          <Button
            variant="contained"
            startIcon={<PostAdd />}
            sx={{
              backgroundColor: theme.palette.primary.main,
              color: theme.palette.primary.contrastText,
              width: "100%",
              "&:hover": {
                backgroundColor: theme.palette.primary.dark,
              },
            }}
            onClick={handleOpenPostModal}
          >
            {t("leftColumn.post")}
          </Button>

          {/* Filtrar */}
          {isHomePage && (
            <Box mt={2} display="flex" justifyContent="center">
              <Button
                startIcon={<FilterList />}
                variant="outlined"
                sx={{
                  borderColor: theme.palette.primary.main,
                  color: theme.palette.primary.main,
                  "&:hover": {
                    borderColor: theme.palette.primary.dark,
                    backgroundColor: theme.palette.action.hover,
                  },
                }}
              >
                {t("leftColumn.filter")}
              </Button>
            </Box>
          )}

        </CardContent>
      </Card>

      {/* Botón flotante para crear proyecto */}
      <Box position="relative" mt={4}>
        <Fab
          color="primary"
          sx={{
            position: "fixed",
            bottom: 24,
            left: 24,
            bgcolor: theme.palette.primary.main,
            color: theme.palette.primary.contrastText,
            "&:hover": { bgcolor: theme.palette.primary.dark },
          }}
          onClick={() => navigate("/project")}
        >
          <Add />
        </Fab>
      </Box>

      {/* Modal de publicación */}
      <Modal open={openPostModal} onClose={handleClosePostModal}>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            bgcolor: "background.paper",
            boxShadow: 24,
            p: 4,
            borderRadius: 2,
            minWidth: 400,
          }}
        >
          <IconButton
            onClick={handleClosePostModal}
            sx={{
              position: "absolute",
              top: 8,
              right: 8,
            }}
          >
            <Close />
          </IconButton>
          <PostForm onClose={handleClosePostModal} />
        </Box>
      </Modal>
    </Box>
  );
}
