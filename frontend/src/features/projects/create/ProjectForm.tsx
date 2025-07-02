import { useState } from "react"
import { useFormik } from "formik"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import {
  Box,
  TextField,
  CircularProgress,
  Paper,
  Typography,
  Button,
  Chip,
  Avatar,
  InputAdornment,
  IconButton,
  Menu,
  MenuItem,
} from "@mui/material"
import {
  Add,
  Close,
  PersonAdd,
  KeyboardArrowDown,
  AttachMoney,
  Euro,
  CurrencyPound,
} from "@mui/icons-material"
import { useProjectSchema } from "src/features/projects/create/useProjectSchema"
import { useProjectService } from "src/services/useProjectService"
import User from "src/models/User"
import { ProjectCreateForm } from "src/services/useProjectService"
import { useTranslation } from "react-i18next"
import MemberModal from "src/features/projects/create/MemberModal"
import { useNavigate } from "react-router-dom"
import CatButton from "src/components/design/CatButton"
import ConfirmModal from "src/components/ConfirmModal"

// Currency options
const CURRENCIES = [
  { code: "ARS", symbol: "AR$", name: "Peso Argentino", icon: null },
  { code: "USD", symbol: "$", name: "US Dollar", icon: <AttachMoney /> },
  { code: "EUR", symbol: "€", name: "Euro", icon: <Euro /> },
  { code: "GBP", symbol: "£", name: "British Pound", icon: <CurrencyPound /> }
]

export default function ProjectForm() {

  const [mainImagePreview, setMainImagePreview] = useState<string | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedCurrency, setSelectedCurrency] = useState(CURRENCIES[0])
  const [currencyMenuAnchor, setCurrencyMenuAnchor] = useState<null | HTMLElement>(null)
  const [additionalImagePreviews, setAdditionalImagePreviews] = useState<string[]>([])
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);


  const projectService = useProjectService();
  const { t } = useTranslation();
  const { projectSchema } = useProjectSchema();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const uploadMutation = useMutation({
    mutationFn: async () => {
      const form: ProjectCreateForm = {
        title: formik.values.projectName,
        content: formik.values.description,
        mercadoPagoUrl: formik.values.mercadoPagoUrl,
        currency: selectedCurrency.code,
        minAmount: Number(formik.values.minAmount),
        maxAmount: Number(formik.values.maxAmount),
      }
      const response = await projectService.createProject(form)

      if (formik.values.mainImage)
        await projectService.uploadProjectTitleImage(response.id, formik.values.mainImage)

      const members: number[] = formik.values.members.map(user => user.id)

      if (members.length > 0)
        await projectService.addProjectMembers(response.id, members)

      formik.values.additionalImages.forEach(async (value) => {
        await projectService.uploadProjectImage(response.id, value)
      })

      queryClient.invalidateQueries({ queryKey: ["projects", 1] });
      navigate("/project/" + response.id)
    },
  })

  const formik = useFormik({
    initialValues: {
      mainImage: null as File | null,
      projectName: "",
      description: "",
      mercadoPagoUrl: "",
      minAmount: "",
      maxAmount: "",
      members: [] as User[],
      additionalImages: [] as File[],
    },
    validationSchema: projectSchema,
    onSubmit: (values) => {
      if (!values.mainImage) return
      setIsConfirmModalOpen(true);
    },
  })

  // Handle main image selection and preview
  const handleMainImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0] || null

    // Update formik
    formik.setFieldValue("mainImage", file)

    // Clear previous preview
    if (mainImagePreview) {
      URL.revokeObjectURL(mainImagePreview)
    }

    // Create new preview if file exists
    if (file) {
      const objectUrl = URL.createObjectURL(file)
      setMainImagePreview(objectUrl)
    } else {
      setMainImagePreview(null)
    }
  }

  // Handle main image selection and preview
  const handleDeleteMainImage = () => {
    // Update formik
    formik.setFieldValue("mainImage", null)

    // Clear previous preview
    if (mainImagePreview) {
      URL.revokeObjectURL(mainImagePreview)
    }

    setMainImagePreview(null)
  }

  // Handle additional image selection and preview
  const handleAdditionalImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0] || null

    if (file) {
      // Update formik
      const updatedImages = [...formik.values.additionalImages, file]
      formik.setFieldValue("additionalImages", updatedImages)

      // Create new preview
      const objectUrl = URL.createObjectURL(file)
      setAdditionalImagePreviews([...additionalImagePreviews, objectUrl])
    }
  }

  // Remove an additional image
  const removeAdditionalImage = (index: number) => {
    // Remove from formik values
    const updatedImages = [...formik.values.additionalImages]
    updatedImages.splice(index, 1)
    formik.setFieldValue("additionalImages", updatedImages)

    // Remove preview and revoke URL
    URL.revokeObjectURL(additionalImagePreviews[index])
    const updatedPreviews = [...additionalImagePreviews]
    updatedPreviews.splice(index, 1)
    setAdditionalImagePreviews(updatedPreviews)
  }

  // Add a member from the modal
  const addMember = (user: User) => {
    const currentMembers = [...formik.values.members]

    // Check if member already exists
    if (!currentMembers.some((member) => member.id === user.id)) {
      formik.setFieldValue("members", [...currentMembers, user])
    }
  }

  // Remove a member
  const removeMember = (userId: number) => {
    const updatedMembers = formik.values.members.filter((member) => member.id !== userId)
    formik.setFieldValue("members", updatedMembers)
  }

  // Open currency menu
  const openCurrencyMenu = (event: React.MouseEvent<HTMLElement>) => {
    setCurrencyMenuAnchor(event.currentTarget)
  }

  // Close currency menu
  const closeCurrencyMenu = () => {
    setCurrencyMenuAnchor(null)
  }

  // Select currency
  const selectCurrency = (currency: (typeof CURRENCIES)[0]) => {
    setSelectedCurrency(currency)
    closeCurrencyMenu()
  }

  return (
    <Paper
      elevation={1}
      sx={{
        mx: "auto",
        borderRadius: 2,
        boxShadow: "0 1px 3px rgba(0,0,0,0.12)",
      }}
    >
      <form onSubmit={formik.handleSubmit}>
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
          onClick={() => document.getElementById("main-image-upload")?.click()}
        >
          <input
            accept="image/png, image/jpeg, image/jpg"
            id="main-image-upload"
            type="file"
            onChange={handleMainImageChange}
            style={{ display: "none" }}
          />

          {mainImagePreview ? (
            <>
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
              <IconButton
                size="small"
                sx={{
                  position: "absolute",
                  top: 4,
                  right: 4,
                  bgcolor: "rgba(255, 255, 255, 0.8)",
                  "&:hover": {
                    bgcolor: "rgba(255, 255, 255, 0.9)",
                  },
                }}
                onClick={() => handleDeleteMainImage()}
              >
                <Close fontSize="small" />
              </IconButton>
            </>

          ) : (
            <Box
              sx={{
                width: 50,
                height: 50,
                borderRadius: "50%",
                border: "2px solid #333",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Add sx={{ fontSize: 30, color: "#333" }} />
            </Box>
          )}
        </Box>

        <Box sx={{ p: 2 }}>
          <TextField
            fullWidth
            id="projectName"
            name="projectName"
            label={t('project.create.title')}
            variant="outlined"
            value={formik.values.projectName}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.projectName && Boolean(formik.errors.projectName)}
            helperText={formik.touched.projectName && formik.errors.projectName}
            sx={{ mb: 2, borderRadius: 2 }}
          />
          <TextField
            fullWidth
            id="description"
            name="description"
            label={t('project.create.description')}
            variant="outlined"
            multiline
            rows={2}
            value={formik.values.description}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.description && Boolean(formik.errors.description)}
            helperText={formik.touched.description && formik.errors.description}
            sx={{ mb: 3 }}
          />
          <TextField
            fullWidth
            id="mercadoPagoUrl"
            name="mercadoPagoUrl"
            label={t('project.create.mercadoPagoUrl')}
            variant="outlined"
            rows={2}
            value={formik.values.mercadoPagoUrl}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.mercadoPagoUrl && Boolean(formik.errors.mercadoPagoUrl)}
            helperText={formik.touched.mercadoPagoUrl && formik.errors.mercadoPagoUrl}
            sx={{ mb: 3 }}
          />

          {/* Members section */}
          <Box sx={{ mb: 3 }}>
            <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", mb: 1 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 500, mr: 2 }}>
                {t('project.create.members')}
              </Typography>
              {formik.values.members.map((member) => (
                <Chip
                  key={member.id}
                  avatar={
                    <Avatar src={`data:image/jpeg;base64,${member.profilePicture}`} />
                  }
                  label={member.name}
                  onDelete={() => removeMember(member.id)}
                  sx={{ borderRadius: 4 }}
                />
              ))}
              {formik.values.members.length < 25 &&
                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<PersonAdd />}
                  onClick={() => setIsModalOpen(true)}
                  sx={{
                    borderRadius: 50,
                    textTransform: "none",
                    px: 2,
                  }}
                >
                  {t('project.create.add')}
                </Button>
              }
            </Box>
          </Box>

          {/* Amounts section */}
          <Box sx={{ mb: 3 }}>
            <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 500, mr: 2 }}>
                {t('project.create.amounts')}
              </Typography>
              <TextField
                id="minAmount"
                name="minAmount"
                placeholder={t('project.create.min')}
                variant="outlined"
                onChange={(e) => {
                  // Only allow integers
                  if (e.target.value === "" || /^[0-9]+$/.test(e.target.value)) {
                    formik.handleChange(e)
                  }
                }}
                value={formik.values.minAmount}
                onBlur={formik.handleBlur}
                error={formik.touched.minAmount && Boolean(formik.errors.minAmount)}
                helperText={formik.touched.minAmount && formik.errors.minAmount}
                sx={{ width: "45%" }}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">{selectedCurrency.symbol}</InputAdornment>
                    ),
                  },
                }}
              />
              <Typography variant="body1" sx={{ mx: 1 }}>
                —
              </Typography>

              <TextField
                id="maxAmount"
                name="maxAmount"
                placeholder={t('project.create.max')}
                variant="outlined"
                value={formik.values.maxAmount}
                onChange={(e) => {
                  // Only allow integers
                  if (e.target.value === "" || /^[0-9]+$/.test(e.target.value)) {
                    formik.handleChange(e)
                  }
                }}
                onBlur={formik.handleBlur}
                error={formik.touched.maxAmount && Boolean(formik.errors.maxAmount)}
                helperText={formik.touched.maxAmount && formik.errors.maxAmount}
                sx={{ width: "45%", mr: 2 }}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">{selectedCurrency.symbol}</InputAdornment>
                    ),
                  },
                }}
              />
              <Button
                variant="outlined"
                size="small"
                endIcon={<KeyboardArrowDown />}
                onClick={openCurrencyMenu}
                sx={{
                  borderRadius: 50,
                  textTransform: "none",
                  px: 2,
                }}
              >
                {selectedCurrency.code}
              </Button>

              <Menu anchorEl={currencyMenuAnchor} open={Boolean(currencyMenuAnchor)} onClose={closeCurrencyMenu}>
                {CURRENCIES.map((currency) => (
                  <MenuItem
                    key={currency.code}
                    onClick={() => selectCurrency(currency)}
                    selected={currency.code === selectedCurrency.code}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      {currency.icon}
                      <Typography>
                        {currency.symbol} - {currency.name}
                      </Typography>
                    </Box>
                  </MenuItem>
                ))}
              </Menu>
            </Box>
          </Box>

          {/* Additional images section */}
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 500, mb: 1 }}>
              {t('project.create.images')}
            </Typography>

            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
              {/* Display additional image previews */}
              {additionalImagePreviews.map((preview, index) => (
                <Box
                  key={index}
                  sx={{
                    position: "relative",
                    width: 120,
                    height: 120,
                    borderRadius: 1,
                    overflow: "hidden",
                  }}
                >
                  <Box
                    component="img"
                    src={preview}
                    alt={`Additional image ${index + 1}`}
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                  <IconButton
                    size="small"
                    sx={{
                      position: "absolute",
                      top: 4,
                      right: 4,
                      bgcolor: "rgba(255, 255, 255, 0.8)",
                      "&:hover": {
                        bgcolor: "rgba(255, 255, 255, 0.9)",
                      },
                    }}
                    onClick={() => removeAdditionalImage(index)}
                  >
                    <Close fontSize="small" />
                  </IconButton>
                </Box>
              ))}

              {/* Add additional image button */}
              {additionalImagePreviews.length < 5 &&
                <Box
                  sx={{
                    width: 120,
                    height: 120,
                    bgcolor: "#e0e0e0",
                    borderRadius: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                  }}
                  onClick={() => document.getElementById("additional-image-upload")?.click()}
                >
                  <input
                    accept="image/png, image/jpeg, image/jpg"
                    id="additional-image-upload"
                    type="file"
                    onChange={handleAdditionalImageChange}
                    style={{ display: "none" }}
                  />
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      border: "2px solid #333",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Add sx={{ fontSize: 24, color: "#333" }} />
                  </Box>
                </Box>
              }
            </Box>

          </Box>

          {/* Submit button */}
          <CatButton
            type="submit"
            variant="contained"
            fullWidth
            disabled={!formik.isValid || uploadMutation.isPending}
            sx={{
              mt: 2,
              py: 1.5,
            }}
          >
            {uploadMutation.isPending ? <CircularProgress size={24} color="inherit" /> : <>{t('project.create.submit')}</>}
          </CatButton>
        </Box>
      </form>

      <ConfirmModal
        open={isConfirmModalOpen}
        message={t("common.confirmationMessage")}
        onConfirm={() => {
          setIsConfirmModalOpen(false);
          uploadMutation.mutate();
        }}
        onCancel={() => setIsConfirmModalOpen(false)}
      />


      <MemberModal
        sx={{
          maxWidth: 500
        }}
        members={formik.values.members}
        addMember={addMember}
        removeMember={removeMember}
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </Paper>
  )
}
