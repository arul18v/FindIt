import axios from "axios";

const configuredApiUrl = import.meta.env.VITE_API_URL?.trim();
const apiBaseUrl = (configuredApiUrl || "https://findit-api-dc00.onrender.com/api").replace(/\/+$/, "");

const api = axios.create({
  baseURL: apiBaseUrl,
  timeout: 30000,
  headers: { "Content-Type": "application/json" }
});

api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem("findit_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
