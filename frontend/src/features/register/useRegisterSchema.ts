import { useTranslation } from "react-i18next";
import * as yup from "yup";


export function useRegisterSchema() {

    const { t } = useTranslation();

    const registerSchema = yup.object().shape({
        username: yup
            .string()
            .required(t("register.errors.username.required"))
            .min(6, t("register.errors.username.minimum")),
        email: yup
            .string()
            .required(t("register.errors.email.required"))
            .email(t("register.errors.email.format")),
        password: yup
            .string()
            .required(t("register.errors.password.required"))
            .min(8, t("register.errors.password.minimum")),
        repeatPassword: yup
            .string()
            .required(t("register.errors.repeat-password.required"))
            .oneOf([yup.ref("password")], t("register.errors.repeat-password.match")),
    });

    return {
        registerSchema
    }
}