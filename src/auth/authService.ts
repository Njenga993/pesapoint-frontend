import api from "../api/clients";
import type { User } from "./authTypes";

export interface LoginResponse {
  access: string;
  refresh: string;
}

export const login = async (username: string, password: string): Promise<LoginResponse> => {
  const response = await api.post("/token/", { username, password });
  return response.data;
};

export const fetchCurrentUser = async (): Promise<User> => {
  const response = await api.get("/accounts/users/me/");
  return response.data;
};
