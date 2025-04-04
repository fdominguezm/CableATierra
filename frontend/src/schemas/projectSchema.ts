import * as yup from "yup"

export const projectSchema = yup.object({
  mainImage: yup
    .mixed()
    .required("Main image is required")
    .test("fileSize", "File size is too large", (value: any) => {
      if (!value) return true
      if (value instanceof File) {
        return value.size <= 5 * 1024 * 1024 // 5MB limit
      }
      return true
    })
    .test("fileType", "Unsupported file format", (value: any) => {
      if (!value) return true
      if (value instanceof File) {
        return ["image/jpeg", "image/png", "image/jpg"].includes(value.type)
      }
      return true
    }),
  projectName: yup.string().required("Project name is required").max(100, "Project name is too long"),
  description: yup.string().max(500, "Description is too long"),
  minAmount: yup
    .number()
    .integer("Amount must be an integer")
    .min(0, "Minimum amount cannot be negative")
    .required("Minimum amount is required"),
  maxAmount: yup
    .number()
    .integer("Amount must be an integer")
    .min(0, "Maximum amount cannot be negative")
    .test("is-greater", "Maximum amount must be greater than minimum", function (value) {
      const { minAmount } = this.parent
      return !value || !minAmount || value >= minAmount
    }),
  members: yup.array().max(25, "You can upload up to 25 images only").of(
    yup.object({
      id: yup.number().required(),
      name: yup.string().required(),
      avatar: yup.string(),
    }),
  ),
  additionalImages: yup.array().max(5,"You can upload up to 5 images only").of(
    yup
      .mixed()
      .test("fileSize", "File size is too large", (value: any) => {
        if (!value) return true
        if (value instanceof File) {
          return value.size <= 5 * 1024 * 1024 // 5MB limit
        }
        return true
      })
      .test("fileType", "Unsupported file format", (value: any) => {
        if (!value) return true
        if (value instanceof File) {
          return ["image/jpeg", "image/png", "image/jpg"].includes(value.type)
        }
        return true
      }),
  ),
})