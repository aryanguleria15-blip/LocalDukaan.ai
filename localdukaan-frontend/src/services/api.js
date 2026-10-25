import axios from "axios";

const TOKEN_KEY = "localdukaan-token";
const USER_KEY = "localdukaan-user";

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api", withCredentials: true });
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const requestUrl = error.config?.url || "";
    const isAuthenticationRequest = /\/auth\/(login|register)$/.test(requestUrl);

    if (error.response?.status === 401 && !isAuthenticationRequest && typeof window !== "undefined") {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
      window.dispatchEvent(new Event("localdukaan:auth-expired"));
    }

    return Promise.reject(error);
  }
);

export const apiMessage = (error, fallback = "Something went wrong. Please try again.") => {
  if (error.response?.data?.message) return error.response.data.message;
  if (error.response?.data?.errors?.[0]?.msg) return error.response.data.errors[0].msg;
  if (error.message === "Network Error") return "Unable to connect to server. Please ensure the backend is running.";
  return error.message || fallback;
};
export default api;
