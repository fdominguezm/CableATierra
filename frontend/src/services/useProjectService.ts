import { useApi } from "./useApi";
import getPaging from "./utils";

export interface ProjectForm {
    title: string;
    content: string;
    currency: string;
    minAmount: number;
    maxAmount: number;
}

export function useProjectService() {

    const api = useApi();

    const createProject = async (form: ProjectForm): Promise<void> => {
        await api.post("/projects", {
            title: form.title,
            content: form.content,
            currency: form.currency,
            minAmount: form.minAmount,
            maxAmount: form.maxAmount
        })
    }

    const getProjects = async (page?: number, pageSize?: number): Promise<void> => {
        await api.get("/projects" + getPaging(true, page, pageSize))
    }

    const getPendingProjects = async (page?: number, pageSize?: number): Promise<void> => {
        await api.get("/projects/pending" + getPaging(true, page, pageSize))
    }

    const getMemberProjects = async (page?: number, pageSize?: number): Promise<void> => {
        await api.get("/projects/member" + getPaging(true, page, pageSize))
    }

    const getFollowingProjects = async (page?: number, pageSize?: number): Promise<void> => {
        await api.get("/projects/following" + getPaging(true, page, pageSize))
    }

    const getProject = async (id: number): Promise<void> => {
        await api.get("/projects/" + id)
    }

    const addProjectMembers = async (id: number, members: number[]): Promise<void> => {
        await api.post("/projects/" + id + "/members", {
            memberIds: members
        })
    }

    const getProjectMembers = async (id: number, page?: number, pageSize?: number): Promise<void> => {
        await api.get("/projects/" + id + "/members" + getPaging(true, page, pageSize))
    }

    const getProjectPendingMembers = async (id: number, page?: number, pageSize?: number): Promise<void> => {
        await api.get("/projects/" + id + "/pending" + getPaging(true, page, pageSize))
    }

    const getProjectRejectedMembers = async (id: number, page?: number, pageSize?: number): Promise<void> => {
        await api.get("/projects/" + id + "/rejected" + getPaging(true, page, pageSize))
    }

    const acceptProjectMember = async (id: number): Promise<void> => {
        await api.get("/projects/" + id + "/accept")
    }

    const rejectProjectMember = async (id: number): Promise<void> => {
        await api.get("/projects/" + id + "/reject")
    }

    const followProject = async (id: number): Promise<void> => {
        await api.post("/projects/" + id + "/followers")
    }

    const getProjectFollowers = async (id: number, page?: number, pageSize?: number): Promise<void> => {
        await api.get("/projects/" + id + "/followers" + getPaging(true, page, pageSize))
    }

    return {
        createProject,
        getProject,
        getProjects,
        getPendingProjects,
        getMemberProjects,
        getFollowingProjects,
        addProjectMembers,
        getProjectMembers,
        getProjectPendingMembers,
        getProjectRejectedMembers,
        acceptProjectMember,
        rejectProjectMember,
        followProject,
        getProjectFollowers
    }
}