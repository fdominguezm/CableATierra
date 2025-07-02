import {
    Notification,
    NotificationType,
    ProjectNotification,
    ProjectNotificationType,
    ProjectPaymentNotification,
    ProjectPaymentNotificationType,
    UserNotification,
    UserNotificationType
} from "src/models/notifications/Notification";

type NotificationContentParser<T> = (json: any) => T;

const notificationParsers: Record<string, NotificationContentParser<any>> = {
    [NotificationType.project]: (json): ProjectNotification => {
        if (
            typeof json.projectId === "number" &&
            Object.values(ProjectNotificationType).includes(json.type)
        ) {
            return json;
        }
        throw new Error("Invalid ProjectNotification");
    },

    [NotificationType.user]: (json): UserNotification => {
        if (
            typeof json.userId === "number" &&
            Object.values(UserNotificationType).includes(json.type)
        ) {
            return json;
        }
        throw new Error("Invalid UserNotification");
    },
    [NotificationType.projectPayment]: (json): ProjectPaymentNotification => {
        if (
            typeof json.projectId === "number" &&
            Object.values(ProjectPaymentNotificationType).includes(json.type)
        ) {
            return json;
        }
        throw new Error("Invalid ProjectPaymentNotification");
    }
};

export function parseNotificationFromString(jsonString: string): Notification<any> {
    let json: any;
    try {
        json = JSON.parse(jsonString);
    } catch {
        throw new Error("Invalid JSON string");
    }

    const { id, type, content, read } = json;

    if (typeof id !== "number" || typeof type !== "string" || typeof content !== "string") {
        throw new Error("Invalid notification format");
    }

    if (!(Object.values(NotificationType) as string[]).includes(type)) {
        throw new Error(`Unknown notification type: ${type}`);
    }

    let parsedContent: any;
    try {
        parsedContent = JSON.parse(content);
    } catch {
        throw new Error("Invalid nested JSON in content");
    }

    const parser = notificationParsers[type as NotificationType];
    if (!parser) {
        throw new Error(`No parser registered for notification type: ${type}`);
    }

    return {
        id,
        type: type as NotificationType,
        content: parser(parsedContent),
        read
    };
}

export function parseNotification(notification: Notification<any>): Notification<any> {
    const { id, type, content, read } = notification;

    if (typeof id !== "number" || typeof type !== "string" || typeof content !== "string") {
        throw new Error("Invalid notification format");
    }

    const parser = notificationParsers[type];
    if (!parser) {
        throw new Error(`No parser registered for notification type: ${type}`);
    }

    let parsedContent: any;
    try {
        parsedContent = JSON.parse(content);
    } catch {
        throw new Error("Invalid nested JSON in content");
    }

    return {
        id,
        type: type as NotificationType,
        content: parser(parsedContent),
        read
    };
}

