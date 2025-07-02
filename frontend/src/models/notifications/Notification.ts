
export interface Notification<T = any> {
    id: number;
    type: NotificationType;
    content: T;
    read: boolean;
}

export enum NotificationType {
    project = "project",
    projectPayment = "projectPayment",
    user = "user"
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

export interface ProjectPaymentNotification {
    projectId: number;
    projectName: string;
    type: ProjectNotificationType;
    amount: number;
    userId: number;
    userName: string;

}

export enum ProjectPaymentNotificationType {
    paymentConfirmationDue = "paymentConfirmationDue",
    paymentRejected = "paymentRejected",
    paymentConfirmed = "paymentConfirmed"
}