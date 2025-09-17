export interface ILoginResponse {
    status: boolean;
    token: string;
    user: IUser
};

export interface IUser {
    id: number;
    name: string;
    phone: string;
    email: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
};