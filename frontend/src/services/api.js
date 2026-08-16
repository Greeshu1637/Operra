import axios from "axios";

export const API_BASE_URL = "http://127.0.0.1:5000";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
  timeout: 10000,
  withCredentials: true,
});

/**
 * Ping the Flask backend root endpoint to verify connectivity.
 * @returns {Promise<boolean>} true when the backend responds successfully
 */
export async function checkBackendConnection() {
  try {
    const response = await api.get("/");
    return response.status === 200;
  } catch {
    return false;
  }
}

export default api;
