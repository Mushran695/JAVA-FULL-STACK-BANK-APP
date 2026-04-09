import api from "./axios";

export interface LoginPayload {
  username: string;
  password: string;
}

export interface RegisterPayload {
  username: string;
  password: string;
  email?: string;
}

export interface AuthResponse {
  token: string;
  user: UserInfo;
}

export interface UserInfo {
  id: number;
  username: string;
  email?: string;
  role: "admin" | "user";
}

export const loginApi = (data: LoginPayload) =>
  api.post<AuthResponse>("/auth/login", data);

export const registerApi = (data: RegisterPayload) =>
  api.post<AuthResponse>("/auth/register", data);

export const getUsersApi = () => api.get<UserInfo[]>("/users");
