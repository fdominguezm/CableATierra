import { useTranslation } from "react-i18next";
import * as yup from "yup"

export function usePostSchema() {

    const { t } = useTranslation();

    const postSchema = yup.object({
        projectId: yup
            .number()
            .required(`${t('post.create.errors.project.required')}`)
            .min(0, `${t('post.create.errors.project.positive')}`),
        title: yup
            .string()
            .required(`${t('post.create.errors.title.required')}`)
            .max(100, `${t('post.create.errors.title.length')}`),
        content: yup
            .string()
            .required(`${t('post.create.errors.content.required')}`)
            .max(500, `${t('post.create.errors.content.length')}`),
        images: yup.array().max(5, `${t('post.create.errors.images.length')}`).of(
            yup.mixed()
                .test("fileSize", `${t('post.create.errors.images.size')}`, (value: any) => {
                    if (!value) return true
                    if (value instanceof File) {
                        return value.size <= 5 * 1024 * 1024 // 5MB limit
                    }
                    return true
                })
                .test("fileType", `${t('post.create.errors.images.unsupported')}`, (value: any) => {
                    if (!value) return true
                    if (value instanceof File) {
                        return ["image/jpeg", "image/png", "image/jpg"].includes(value.type)
                    }
                    return true
                }),
        )
    })

    return {
        postSchema
    }
}