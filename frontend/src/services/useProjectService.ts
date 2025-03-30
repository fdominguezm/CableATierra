import { useApi } from "./useApi";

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

    const getProject = async (id: number): Promise<void> => {
        await api.get("/projects/"+id)
    }

    return {
        createProject,
        getProject
    }
}