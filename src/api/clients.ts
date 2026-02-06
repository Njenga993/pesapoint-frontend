import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token");
  const businessId = localStorage.getItem("active_business_id");

  // --- CRITICAL FIX ---
  // Do NOT send the token for the login or token refresh endpoints
  const isAuthEndpoint = config.url?.includes("/token/");
  
  if (token && !isAuthEndpoint) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  // --- END OF FIX ---

  // Only attach business header AFTER one is selected
  if (businessId && !isAuthEndpoint) {
    config.headers["X-Business-ID"] = businessId;
  }

  return config;
});

export default api;