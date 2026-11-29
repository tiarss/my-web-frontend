import { apiRequest } from "@/services";
import type { AuthUser } from "@/types/api";

export interface LoginPayload {
  email: string;
  password: string;
}

export const authService = {
  async login(payload: LoginPayload) {
    const res = await apiRequest<AuthUser>("/auth/login", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return res.data;
  },

  async me() {
    const res = await apiRequest<AuthUser>("/auth/me");
    return res.data;
  },

  async logout() {
    const res = await apiRequest<null>("/auth/logout", {
      method: "POST",
    });
    return res.data;
  },
};
