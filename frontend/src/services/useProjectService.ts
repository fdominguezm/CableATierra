import Project from "../models/Project";
import PagedContent from "../models/PagedContent";
import { useApi } from "./useApi";
import getPaging from "./utils";
import User from "../models/User";
import Tag from "src/models/Tag";
import UserDebt from "src/models/UserDebt";

export interface ProjectCreateForm {
    title: string;
    content: string;
    mercadoPagoUrl: string;
    currency: string;
    minAmount: number;
    maxAmount: number;
}

export function useProjectService() {

    const api = useApi();

    const createProject = async (form: ProjectCreateForm): Promise<Project> => {
        const response = await api.post("/projects", {
            title: form.title,
            content: form.content,
            mercadoPagoUrl: form.mercadoPagoUrl,
            currency: form.currency,
            minAmount: form.minAmount,
            maxAmount: form.maxAmount
        })
        return response.data
    }

    const uploadProjectTitleImage = async (projectId: number, image: File): Promise<void> => {
        const formData = new FormData();
        formData.append("image", image);

        await api.post(`/projects/${projectId}/images/title`, formData, {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        });
    };

    const uploadProjectImage = async (projectId: number, image: File): Promise<void> => {
        const formData = new FormData();
        formData.append("image", image);

        await api.post(`/projects/${projectId}/images`, formData, {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        });
    };

    const addProjectMembers = async (id: number, members: number[]): Promise<void> => {
        await api.post("/projects/" + id + "/members", {
            memberIds: members
        })
    }

    const addProjectTags = async (id: number, tags: number[]): Promise<void> => {
        await api.post("/projects/" + id + "/tags", {
            tagIds: tags
        })
    }

    const acceptProjectMember = async (id: number): Promise<void> => {
        await api.post("/projects/" + id + "/accept")
    }

    const rejectProjectMember = async (id: number): Promise<void> => {
        await api.post("/projects/" + id + "/reject")
    }

    const followProject = async (id: number): Promise<void> => {
        await api.post("/projects/" + id + "/follow")
    }

    const unfollowProject = async (id: number): Promise<void> => {
        await api.delete("/projects/" + id + "/follow")
    }

    const addPayment = async (id: number, amount: number): Promise<void> => {
        await api.post("/projects/" + id + "/payments", {
            amount: amount
        })
    }

    const userConfirmedPayment = async (id: number, amount: number): Promise<void> => {
        await api.post("/projects/" + id + "/payment/userconfirmed", {
            amount: amount
        })
    }

    const ownerConfirmedPayment = async (id: number, userId: number, amount: number): Promise<void> => {
        await api.post("/projects/" + id + "/payment/ownerconfirmed", {
            amount: amount,
            userId: userId
        })
    }

    const ownerRejectedPayment = async (id: number, userId: number, amount: number): Promise<void> => {
        await api.post("/projects/" + id + "/payment/ownerrejected", {
            amount: amount,
            userId: userId
        })
    }



    const getProjects = async (page?: number, pageSize?: number): Promise<PagedContent<Project>> => {
        return (await api.get("/projects" + getPaging(true, page, pageSize))).data
    }

    const getProject = async (id: number): Promise<Project> => {
        return (await api.get("/projects/" + id)).data
    }

    const getProjectImages = async (id: number, page?: number, pageSize?: number): Promise<PagedContent<number>> => {
        return (await api.get("/projects/" + id + "/images" + getPaging(true, page, pageSize))).data
    }

    const getProjectMembers = async (id: number, page?: number, pageSize?: number): Promise<PagedContent<User>> => {
        return (await api.get("/projects/" + id + "/members" + getPaging(true, page, pageSize))).data
    }

    const getProjectPendingMembers = async (id: number, page?: number, pageSize?: number): Promise<PagedContent<User>> => {
        return (await api.get("/projects/" + id + "/pending" + getPaging(true, page, pageSize))).data
    }

    const getProjectRejectedMembers = async (id: number, page?: number, pageSize?: number): Promise<PagedContent<User>> => {
        return (await api.get("/projects/" + id + "/rejected" + getPaging(true, page, pageSize))).data
    }

    const getProjectFollowers = async (id: number, page?: number, pageSize?: number): Promise<PagedContent<User>> => {
        return (await api.get("/projects/" + id + "/followers" + getPaging(true, page, pageSize))).data
    }

    const getProjectPayments = async (id: number): Promise<number> => {
        return (await api.get("/projects/" + id + "/payments")).data
    }

    const getProjectTags = async (id: number): Promise<Tag[]> => {
        return (await api.get("/projects/" + id + "/tags")).data
    }




    const getUserPendingProjects = async (userId: number, page?: number, pageSize?: number): Promise<PagedContent<Project>> => {
        return (await api.get("/users/" + userId + "/projects/pending" + getPaging(true, page, pageSize))).data
    }

    const getUserMemberProjects = async (userId: number, page?: number, pageSize?: number): Promise<PagedContent<Project>> => {
        return (await api.get("/users/" + userId + "/projects/members" + getPaging(true, page, pageSize))).data
    }

    const getUserFollowingProjects = async (userId: number, page?: number, pageSize?: number): Promise<PagedContent<Project>> => {
        return (await api.get("/users/" + userId + "/projects/following" + getPaging(true, page, pageSize))).data
    }

    const getUserCollaborationsProjects = async (userId: number, page?: number, pageSize?: number): Promise<PagedContent<Project>> => {
        return (await api.get("/users/" + userId + "/projects/collaborations" + getPaging(true, page, pageSize))).data
    }

    const getAllTags = async (page?: number, pageSize?: number): Promise<PagedContent<Tag>> => {
        return (await api.get("/projects/tags" + getPaging(true, page, pageSize))).data
    }

    const getUserDebt = async (id: number): Promise<UserDebt> => {
        return (await api.get("/projects/" + id + "/debt")).data
    }


    const isPendingMember = async (projectId: number): Promise<boolean> => {
        return (await api.get("/projects/pending/" + projectId)).data
    }

    const isProjectFollower = async (projectId: number): Promise<boolean> => {
        return (await api.get("/projects/following/" + projectId)).data
    }

    const searchProjects = async (query: string, page?: number, pageSize?: number): Promise<PagedContent<Project>> => {
        return (await api.get("/projects/search?query=" + query + getPaging(false, page, pageSize))).data
    }


    return {
        createProject,
        uploadProjectTitleImage,
        uploadProjectImage,
        addProjectMembers,
        acceptProjectMember,
        rejectProjectMember,
        followProject,
        unfollowProject,
        addPayment,
        addProjectTags,
        userConfirmedPayment,
        ownerConfirmedPayment,
        ownerRejectedPayment,

        getProject,
        getProjects,
        getProjectImages,
        getProjectMembers,
        getProjectPendingMembers,
        getProjectRejectedMembers,
        getProjectFollowers,
        getProjectPayments,
        getProjectTags,

        getUserPendingProjects,
        getUserMemberProjects,
        getUserFollowingProjects,
        getUserCollaborationsProjects,
        getUserDebt,

        isPendingMember,
        isProjectFollower,

        getAllTags,

        searchProjects
    }
}