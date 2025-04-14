import { useTranslation } from "react-i18next";

export default function Error() {
    const { t } = useTranslation();

    return (
        <div>
            <h1>Oops!</h1>
            <p>{t("error.message")}</p>
        </div>
    );
}