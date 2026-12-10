import { client } from "./client";
import type { User } from "../types/user";

export interface LoginResponse {
  token: string;
  user: User;
}

// POST /auth/register → oluşturulan kullanıcı (201)
export async function register(name: string, email: string, password: string): Promise<User> {
  const res = await client.post<User>("/auth/register", { name, email, password });
  return res.data;
}

// POST /auth/login → { token, user }
export async function login(email: string, password: string): Promise<LoginResponse> {
  const res = await client.post<LoginResponse>("/auth/login", { email, password });
  return res.data;
}

// GET /auth/me: token'ı interceptor ekler
export async function getCurrentUser(): Promise<User> {
  const res = await client.get<User>("/auth/me");
  return res.data;
}
