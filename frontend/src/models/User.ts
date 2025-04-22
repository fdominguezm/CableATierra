

export default interface User {
    id: number;
    name: string;
    email: string;
    profilePicture: string | null;
    provider: string;
}