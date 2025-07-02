import { useTranslation } from "react-i18next"
import * as yup from "yup"


export function useProjectSchema() {

  const { t } = useTranslation();

  const projectSchema = yup.object({
    mainImage: yup
      .mixed()
      .required(`${t('project.create.errors.mainImage.required')}`)
      .test("fileSize", `${t('project.create.errors.mainImage.size')}`, (value: any) => {
        if (!value) return true
        if (value instanceof File) {
          return value.size <= 5 * 1024 * 1024 // 5MB limit
        }
        return true
      })
      .test("fileType", `${t('project.create.errors.mainImage.unsupported')}`, (value: any) => {
        if (!value) return true
        if (value instanceof File) {
          return ["image/jpeg", "image/png", "image/jpg"].includes(value.type)
        }
        return true
      }),
    projectName: yup.string().required(`${t('project.create.errors.title.required')}`).max(100, `${t('project.create.errors.title.length')}`),
    description: yup.string().required(`${t('project.create.errors.description.required')}`).max(500, `${t('project.create.errors.description.length')}`),
    mercadoPagoUrl: yup.string().required(`${t('project.create.errors.mercadoPagoUrl.required')}`).max(255, `${t('project.create.errors.mercadoPagoUrl.length')}`),
    minAmount: yup
      .number()
      .integer(`${t('project.create.errors.amount.int')}`)
      .min(0, `${t('project.create.errors.amount.positive')}`)
      .required(`${t('project.create.errors.amount.required')}`),
    maxAmount: yup
      .number()
      .integer(`${t('project.create.errors.amount.int')}`)
      .min(0, `${t('project.create.errors.amount.positive')}`)
      .required(`${t('project.create.errors.amount.required')}`)
      .test("is-greater", `${t('project.create.errors.amount.greater')}`, function (value) {
        const { minAmount } = this.parent
        return !value || !minAmount || value >= minAmount
      }),
    members: yup.array().max(25, `${t('project.create.errors.members.length')}`).of(
      yup.object({
        id: yup.number().required(),
        name: yup.string().required(),
        avatar: yup.string(),
      }),
    ),
    additionalImages: yup.array().max(5, `${t('project.create.errors.images.length')}`).of(
      yup
        .mixed()
        .test("fileSize", `${t('project.create.errors.images.size')}`, (value: any) => {
          if (!value) return true
          if (value instanceof File) {
            return value.size <= 5 * 1024 * 1024 // 5MB limit
          }
          return true
        })
        .test("fileType", `${t('project.create.errors.images.format')}`, (value: any) => {
          if (!value) return true
          if (value instanceof File) {
            return ["image/jpeg", "image/png", "image/jpg"].includes(value.type)
          }
          return true
        }),
    ),
  })

  return {
    projectSchema
  }
}