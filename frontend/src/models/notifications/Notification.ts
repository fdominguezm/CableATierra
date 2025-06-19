export interface Notification<T = any> {
    id: number;
    type: NotificationType;
    content: T;
    read: boolean;
}

export enum NotificationType {
    project = "project",
    user = "user",
    // Add new types here in the future
}

export interface ProjectNotification {
    projectId: number;
    type: ProjectNotificationType;
}

export enum ProjectNotificationType {
    memberInvitation = "memberInvitation",
    paymentDue = "paymentDue"
}

export interface UserNotification {
    userId: number;
    type: UserNotificationType;
}

export enum UserNotificationType {
    follow = "follow",
}