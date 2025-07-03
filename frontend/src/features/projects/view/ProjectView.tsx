import { useEffect, useRef, useState } from "react"
import {
  Avatar,
  Box,
  Chip,
  Collapse,
  Fab,
  IconButton,
  Paper,
  Snackbar,
  Typography,
  useTheme,
} from "@mui/material"
import ProgressBar from "src/features/projects/view/ProjectProgressBar"
import { useNavigate, useParams } from "react-router-dom"
import { useMutation, useQueries, useQuery, useQueryClient } from "@tanstack/react-query"
import { useProjectService } from "src/services/useProjectService"
import LoadingComponent from "src/components/LoadingComponent"
import ErrorComponent from "src/components/ErrorComponent"
import { useTranslation } from "react-i18next"
import ProjectPosts from "src/features/projects/view/ProjectPosts"
import { useImageService } from "src/services/useImageService"
import ImagePreviews from "src/features/images/ImagePreviews"
import ProjectModal from "src/features/projects/view/ProjectModal"
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import VolunteerActivismIcon from '@mui/icons-material/VolunteerActivism';
import ProjectInvitationModal from "src/features/projects/view/ProjectInvitationModal"
import ProjectPaymentModal from "src/features/projects/view/ProjectPaymentModal"
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import CatButton from "src/components/design/CatButton"
import UserTagSelector from "src/features/tags/UserTagSelector"
import CloseIcon from "@mui/icons-material/Close";
import { useAuth } from "src/contexts/AuthContext"
import PaymentIcon from '@mui/icons-material/Payment';
import PaymentConfirmationModal from "./PaymentConfirmationModal"
import UserDebt from "src/models/UserDebt"
import PendingActionsIcon from '@mui/icons-material/PendingActions';


export default function ProjectView() {

  const projectService = useProjectService();
  const imageService = useImageService();
  const theme = useTheme();
  const queryClient = useQueryClient();

  const { t } = useTranslation();

  const { projectId } = useParams();

  const [mainImagePreview, setMainImagePreview] = useState<string | null>(null)

  const [open, setOpen] = useState(false);

  const handleOpenModal = () => setOpen(true);
  const handleCloseModal = () => setOpen(false);

  const [openInvitation, setOpenInvitation] = useState(false);

  const handleOpenInvitationModal = () => setOpenInvitation(true);
  const handleCloseInvitationModal = () => setOpenInvitation(false);

  const [openPayment, setOpenPayment] = useState(false);

  const handleOpenPaymentModal = () => setOpenPayment(true);
  const handleClosePaymentModal = () => setOpenPayment(false);

  const [isTagModalOpen, setIsTagModalOpen] = useState(false);

  const [openPaymentSnackbar, setOpenPaymentSnackbar] = useState(false);
  const [openPaymentErrorSnackbar, setOpenPaymentErrorSnackbar] = useState(false);
  const [openPaymentConfirmationModal, setOpenPaymentConfirmationModal] = useState(false);
  const [userDebt, setUserDebt] = useState<UserDebt | null>(null);


  const { user } = useAuth();
  const navigate = useNavigate();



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

  const { data: membersData } = useQuery({
    queryFn: async () => {
      const response = await projectService.getProjectMembers(projectData!.id)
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

  const imageQueries = useQueries({
    queries: (imagesData ?? []).map((id) => ({
      queryKey: ["image", id],
      queryFn: async () => await imageService.getImage(id),
      enabled: !!id,
    })),
  });

  // Create previews once images are loaded
  const imagePreviews = imageQueries.map((query) => {
    if (query.data?.image) {
      const mimeType = "image/jpeg";
      return `data:${mimeType};base64,${query.data.image}`;
    }
    return null;
  });

  const { data: isFollowing } = useQuery({
    queryFn: async () => projectService.isProjectFollower(projectData!.id),
    queryKey: ["project", "following", projectData?.id],
    enabled: !!projectData
  })

  const followMutation = useMutation({
    mutationFn: async () => projectService.followProject(projectData!.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["project", "following", projectData?.id] });
    }
  })

  const unfollowMutation = useMutation({
    mutationFn: async () => projectService.unfollowProject(projectData!.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["project", "following", projectData?.id] });
    }
  })

  const { data: isPendingMember } = useQuery({
    queryFn: async () => projectService.isPendingMember(projectData!.id),
    queryKey: ["project", "pending", projectData?.id],
    enabled: !!projectData
  })

  const { data: projectPayment } = useQuery({
    queryFn: async () => {
      const response = await projectService.getUserDebt(Number(projectId))
      setUserDebt(response);

      return projectService.getProjectPayments(projectData!.id)
    },
    queryKey: ["project", "payment", projectData?.id],
    enabled: !!projectData
  })

  const [showImage, setShowImage] = useState(true);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const lastScrollTop = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      if (scrollContainerRef.current) {
        const currentScrollTop = scrollContainerRef.current.scrollTop;

        // Show image if back at top
        if (currentScrollTop === 0) {
          setShowImage(true);
        }
        // Hide image when scrolling down from top
        else if (currentScrollTop > lastScrollTop.current + 5) {
          setShowImage(false);
        }

        lastScrollTop.current = currentScrollTop;
      }
    };

    const container = scrollContainerRef.current
    if (container) {
      container.addEventListener("scroll", handleScroll);
    }

    return () => {
      if (container) {
        container.removeEventListener("scroll", handleScroll);
      }
    }
  }, [projectData]);

  const handleScrollUpClick = () => {
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const { isLoading: isTagsLoading, isError: isTagsError } = useQuery({
    queryFn: async () => {
      const response = await projectService.getProjectTags(Number(projectId))

      if (user?.id == projectData?.creatorId && response?.length == 0) {
        setIsTagModalOpen(true);
      }
      return response;
    },
    queryKey: ["projectTags", Number(projectId), user?.id],
    enabled: !!projectId && !!projectData,
  });


  if (isLoading || isTagsLoading) {
    return <LoadingComponent />
  }

  if (isError || isTagsError) {
    return <ErrorComponent />
  }


  return (
    <>
      <Paper
        elevation={1}
        sx={{
          width: "100%",
          borderRadius: 2,
          overflow: "hidden",
          boxShadow: theme.shadows[3],
          flexShrink: 0,
          p: 2
        }}
      >
        <Collapse in={showImage}>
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
        </Collapse>


        <Box
          sx={{
            px: 2,
            mt: 2,
            width: "100%",
            display: "flex",
            alignItems: "center",
            position: "relative",
            justifyContent: "space-between",
          }}
        >
          <Typography variant="h5">
            {projectData?.title}
          </Typography>
          {isFollowing !== undefined &&
            <>
              {!isFollowing ?
                <CatButton
                  size="small"
                  variant="outlined"
                  onClick={() => followMutation.mutate()}
                  disabled={followMutation.isPending}
                >
                  <PersonAddIcon />
                  {t('project.view.follow')}
                </CatButton>
                :
                <CatButton
                  size="small"
                  onClick={() => unfollowMutation.mutate()}
                  disabled={unfollowMutation.isPending}
                >
                  {t('project.view.following')}
                </CatButton>
              }
            </>
          }
        </Box>

        <Box
          sx={{
            p: 2,
            width: "100%",
            display: "flex",
            alignItems: "center",
            position: "relative",
            justifyContent: "space-between",
          }}
        >
          {/* Progress Bar */}
          <Box width='80%'>
            {projectPayment ?
              <ProgressBar
                currentAmount={projectPayment}
                minAmount={projectData!.minAmount}
                maxAmount={projectData!.maxAmount}
              /> :
              <ProgressBar
                currentAmount={0}
                minAmount={projectData!.minAmount}
                maxAmount={projectData!.maxAmount}
              />
            }
          </Box>
          {user?.id != projectData?.creatorId && !!userDebt && (
            !userDebt?.paymentPendingConfirmationFromOwner ?
              userDebt?.debt == 0 ? (
                <CatButton
                  size="small"
                  sx={{
                    ml: 2,
                  }}
                  onClick={handleOpenPaymentModal}
                >
                  <VolunteerActivismIcon />
                  {t('project.view.colaborate')}
                </CatButton>
              ) : (
                <CatButton
                  size="small"
                  sx={{
                    backgroundColor: 'lightblue',
                    ml: 2,
                  }}
                  onClick={() => setOpenPaymentConfirmationModal(true)}
                >
                  <PaymentIcon />
                  {t('project.view.payDebt')}
                </CatButton>
              )
              :
              <CatButton
                size="small"
                sx={{
                  ml: 2,
                }}
                onClick={handleOpenPaymentModal}
                disabled
              >
                <PendingActionsIcon />
                {t('project.view.pending')}
              </CatButton>


          )}
        </Box>

        {isPendingMember &&
          <Box
            sx={{
              px: 2,
              width: "100%",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography variant="subtitle1">
              {t('project.view.invitation')}
            </Typography>
            <CatButton
              variant="outlined"
              onClick={handleOpenInvitationModal}
              sx={{
                ml: 2
              }}
            > {t('project.view.invitation-btn')}
            </CatButton>
          </Box>
        }
      </Paper>

      <Box
        ref={scrollContainerRef}
        sx={{ overflowY: "auto", flexGrow: 1 }}
      >

        <Typography sx={{ p: 2 }}>
          {projectData?.content}
        </Typography>

        <Box sx={{ ml: 2, mb: 2 }}>
          <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", mb: 1 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
              {t('project.view.members')}:
            </Typography>
            {membersData?.map((member) => (
              <Box sx={{ ml: 1 }} key={member.id}>
                <Chip
                  key={member.id}
                  avatar={
                    <Avatar src={`data:image/jpeg;base64,${member.profilePicture}`} />
                  }
                  label={member.name}
                  sx={{ borderRadius: 4, color: 'black' }}
                  color="primary"
                  variant="outlined"
                  onClick={() => {
                    navigate(`/profile/${member.id}`)
                  }}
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

        <Box sx={{ ml: 2, mb: 2 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 500, mb: 1 }}>
            {t('project.view.images')}:
          </Typography>

          <Box display="flex" onClick={handleOpenModal} sx={{ cursor: 'pointer' }}>
            <ImagePreviews images={imagePreviews} />
          </Box>
        </Box>

        {projectData &&
          < Box sx={{ p: 2 }} >
            <ProjectPosts projectId={projectData.id} />
          </Box >
        }

        <Collapse in={!showImage}>
          <Fab
            onClick={handleScrollUpClick}
            color="primary"
            size="medium"
            sx={{
              position: "fixed",
              left: "50%",
              transform: "translateX(-50%)",
              bottom: "16px",
            }}
          >
            <KeyboardArrowUpIcon />
          </Fab>
        </Collapse>

      </Box >
      <ProjectModal images={imagePreviews} open={open} onClose={handleCloseModal} />
      {projectData && <ProjectInvitationModal project={projectData} open={openInvitation} onClose={handleCloseInvitationModal} />}
      {projectData && <ProjectPaymentModal project={projectData} open={openPayment} onClose={handleClosePaymentModal} openSnackbar={setOpenPaymentSnackbar} />}

      <UserTagSelector
        open={isTagModalOpen}
        id={Number(projectId)}
        onClose={() => setIsTagModalOpen(false)}
        title={t('project.create.selectTags')}
        tagPostFunction={projectService.addProjectTags}
        tagLimit={5}
        text="projectTags"
      />
      <Snackbar
        open={openPaymentSnackbar}
        autoHideDuration={6000}
        onClose={() => setOpenPaymentSnackbar(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        message={t("payment.success")}
        action={
          <IconButton
            size="small"
            aria-label="close"
            color="inherit"
            onClick={() => setOpenPaymentSnackbar(false)}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        }
        sx={{
          position: "relative",
          bottom: -40, // Move it below the box
          "& .MuiSnackbarContent-root": {
            backgroundColor: "green",
            color: "white",
            justifyContent: "center",
          },
        }}
      />
      <Snackbar
        open={openPaymentErrorSnackbar}
        autoHideDuration={6000}
        onClose={() => setOpenPaymentErrorSnackbar(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        message={t("payment.failure")}
        action={
          <IconButton
            size="small"
            aria-label="close"
            color="inherit"
            onClick={() => setOpenPaymentErrorSnackbar(false)}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        }
        sx={{
          position: "relative",
          bottom: -40, // Move it below the box
          "& .MuiSnackbarContent-root": {
            backgroundColor: "red",
            color: "white",
            justifyContent: "center",
          },
        }}
      />
      {projectData?.mercadoPagoUrl && !!userDebt &&
        <PaymentConfirmationModal
          open={openPaymentConfirmationModal}
          onClose={() => setOpenPaymentConfirmationModal(false)}
          onConfirm={() => {
            projectService.userConfirmedPayment(projectData!.id, userDebt!.debt)
            setOpenPaymentSnackbar(true);
            setUserDebt({ debt: 0, paymentPendingConfirmationFromOwner: true });
            
          }}
          onFailed={() => {
            setOpenPaymentErrorSnackbar(true);
          }}
          amount={userDebt!.debt}
          projectTitle={projectData!.title}
          currency={projectData!.currency}
          paymentUrl={projectData!.mercadoPagoUrl}
        />
      }

    </>

  )
}
