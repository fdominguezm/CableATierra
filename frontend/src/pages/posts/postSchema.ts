import { useTranslation } from "react-i18next";
import * as yup from "yup"

export function usePostSchema() {

    const { t } = useTranslation();

    const postSchema = yup.object({
        projectId: yup
            .number()
            .required()
            .min(0),
        title: yup
            .string()
            .required()
            .max(100),
        content: yup
            .string()
            .required()
            .max(500),
        images: yup.array().max(5).of(
            yup.mixed()
                .test("fileSize", `${t('')}`, (value: any) => {
                    if (!value) return true
                    if (value instanceof File) {
                        return value.size <= 5 * 1024 * 1024 // 5MB limit
                    }
                    return true
                })
                .test("fileType", `${t('')}`, (value: any) => {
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