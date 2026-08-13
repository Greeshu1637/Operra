import api from "./api";

export async function login(email, password) {
  const response = await api.post("/api/auth/login", { email, password });
  return response.data;
}

export async function register(fullName, email, password, role) {
  const response = await api.post("/api/auth/register", {
    full_name: fullName,
    email,
    password,
    role,
  });
  return response.data;
}
