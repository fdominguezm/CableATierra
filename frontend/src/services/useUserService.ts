import Tag from "src/models/Tag";
import PagedContent from "../models/PagedContent";
import User from "../models/User";
import { useApi } from "./useApi";
import getPaging from "./utils";


export function useUserService() {

    const api = useApi();

    const getUserMe = async (): Promise<User> => {
        return (await api.get("/users/me")).data
    }

    const getUserByEmail = async (email: string): Promise<User> => {
        return (await api.get("/users/email?email=" + email)).data
    }

    const searchUser = async (name: string, page?: number, pageSize?: number): Promise<PagedContent<User>> => {
        return (await api.get("/users/search?name=" + name + getPaging(false, page, pageSize))).data
    }

    const getUserById = async (id: number): Promise<User> => {
        return (await api.get("/users/" + id)).data
    }

    const getFollowers = async (id: number, page?: number, pageSize?: number): Promise<PagedContent<User>> => {
        return (await api.get("/users/" + id + "/followers" + getPaging(true, page, pageSize))).data
    }

    const searchFollowers = async (id: number, name: string, page?: number, pageSize?: number): Promise<PagedContent<User>> => {
        return (await api.get("/users/" + id + "/followers?name=" + name + getPaging(false, page, pageSize))).data
    }

    const getFollowing = async (id: number, page?: number, pageSize?: number): Promise<PagedContent<User>> => {
        return (await api.get("/users/" + id + "/following" + getPaging(true, page, pageSize))).data
    }

    const searchFollowing = async (id: number, name: string, page?: number, pageSize?: number): Promise<PagedContent<User>> => {
        return (await api.get("/users/" + id + "/following?name=" + name + getPaging(false, page, pageSize))).data
    }

    const getFriends = async (id: number, page?: number, pageSize?: number): Promise<PagedContent<User>> => {
        return (await api.get("/users/" + id + "/friends" + getPaging(true, page, pageSize))).data
    }

    const getUserTags = async (id: number): Promise<Tag[]> => {
        return (await api.get("/users/" + id + "/tags" )).data
    }

    const searchFriends = async (id: number, name: string, page?: number, pageSize?: number): Promise<PagedContent<User>> => {
        return (await api.get("/users/" + id + "/friends?name=" + name + getPaging(false, page, pageSize))).data
    }

    const follow = async (id: number): Promise<void> => {
        await api.post("/users/" + id + "/follow")
    }

    const unfollow = async (id: number): Promise<void> => {
        await api.delete("/users/" + id + "/follow")
    }

    const isFollowing = async (userId: number): Promise<boolean> => {
        return (await api.get("/users/" + userId + "/follow")).data
    }

    const saveUserTags = async (id: number, tags: number[]): Promise<void> => {
        await api.post("/users/" + id + "/tags", {
            tagIds: tags
        })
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
        getUserTags,
        searchFriends,
        follow,
        unfollow,
        isFollowing,
        saveUserTags
    }

}