import { useTranslation } from "react-i18next";
import * as yup from "yup";


export function useEditUserSchema() {

    const { t } = useTranslation();

    const editUserSchema = yup.object().shape({
        username: yup
            .string()
            .required(t("register.errors.username.required"))
            .min(6, t("register.errors.username.minimum")),
        password: yup
            .string()
            .min(8, t("register.errors.password.minimum")),
        newPassword: yup
            .string()
            .min(8, t("register.errors.password.minimum")),
        repeatPassword: yup
            .string()
            .oneOf([yup.ref("newPassword")], t("register.errors.repeat-password.match")),
        profilePicture: yup
            .mixed()
            .notRequired()
            .test("fileSize", `${t('register.errors.profilePicture.size')}`, (value: any) => {
                if (!value) return true
                if (value instanceof File) {
                    return value.size <= 5 * 1024 * 1024 // 5MB limit
                }
                return true
            })
            .test("fileType", `${t('register.errors.profilePicture.unsupported')}`, (value: any) => {
                if (!value) return true
                if (value instanceof File) {
                    return ["image/jpeg", "image/png", "image/jpg"].includes(value.type)
                }
                return true
            }),
    });

    return {
        editUserSchema
    }
}