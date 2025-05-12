import { Typography } from "@mui/material";
import React from "react";
import { useTranslation } from "react-i18next";
import { formatDistanceToNow, Locale } from "date-fns";
import { enUS, es } from "date-fns/locale";

// Map i18next language codes to date-fns locales
const localeMap: Record<string, Locale> = {
    en: enUS,
    es: es,
    // add more as needed
};

interface ChatMessageProps {
    messageId: number;
    isMine: boolean;
    content: string;
    timestamp: Date;
}

export default function ChatMessage({
    messageId,
    isMine,
    content,
    timestamp
}: ChatMessageProps) {
    const { i18n, t } = useTranslation();
    const currentLocale = localeMap[i18n.language] ?? enUS;

    return (
        <div
            key={messageId}
            style={{
                padding: "10px 14px",
                marginBottom: 6,
                borderRadius: 20,
                maxWidth: "75%",
                alignSelf: isMine ? "flex-end" : "flex-start",
                background: isMine ? "#FFA07A" : "#fff",
                color: isMine ? "#fff" : "#000",
                boxShadow: isMine ? "none" : "0px 2px 5px rgba(0, 0, 0, 0.2)",
            }}
        >
            <div>
                <Typography>{content}</Typography>
                <Typography
                    variant="caption"
                    sx={{
                        display: "block",
                        textAlign: "right",
                        fontSize: "10px",
                        opacity: 0.5,
                        mt: 0.5
                    }}
                >
                    {timestamp && !isNaN(new Date(timestamp).getTime())
                        ? formatDistanceToNow(new Date(timestamp), {
                            addSuffix: true,
                            locale: currentLocale,
                        })
                        : t("common.justNow") 
                    }
                </Typography>
            </div>

        </div>
    );
}

