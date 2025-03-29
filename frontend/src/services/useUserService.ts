import { useApi } from "./useApi";
import getPaging from "./utils";


export function useUserService() {

    const api = useApi();

    const getUserMe = async (): Promise<void> => {
        await api.get("/users/me")
    }

    const getUserByEmail = async (email: string): Promise<void> => {
        await api.get("/users/email?email=" + email);
    }

    const searchUser = async (name: string, page?: number, pageSize?: number): Promise<void> => {
        await api.get("/users/search?name=" + name + getPaging(false, page, pageSize))
    }

    const getUserById = async (id: number): Promise<void> => {
        await api.get("/users/" + id);
    }

    const getFollowers = async (id: number, page?: number, pageSize?: number): Promise<void> => {
        await api.get("/users/" + id + "/followers" + getPaging(true, page, pageSize))
    }

    const searchFollowers = async (id: number, name: string, page?: number, pageSize?: number): Promise<void> => {
        await api.get("/users/" + id + "/followers?name=" + name + getPaging(false, page, pageSize))
    }

    const getFollowing = async (id: number, page?: number, pageSize?: number): Promise<void> => {
        await api.get("/users/" + id + "/following" + getPaging(true, page, pageSize))
    }

    const searchFollowing = async (id: number, name: string, page?: number, pageSize?: number): Promise<void> => {
        await api.get("/users/" + id + "/following?name=" + name + getPaging(false, page, pageSize))
    }

    const getFriends = async (id: number, page?: number, pageSize?: number): Promise<void> => {
        await api.get("/users/" + id + "/friends" + getPaging(true, page, pageSize))
    }

    const searchFriends = async (id: number, name: string, page?: number, pageSize?: number): Promise<void> => {
        await api.get("/users/" + id + "/friends?name=" + name + getPaging(false, page, pageSize))
    }

    const follow = async (id: number): Promise<void> => {
        await api.post("/users/" + id + "/follow")
    }

    return {
        getUserMe,
        getUserByEmail,
        searchUser,
        getUserById,
        getFollowers,
        searchFollowers,
        getFollowing,
        searchFollowing,
        getFriends,
        searchFriends,
        follow
    }

}