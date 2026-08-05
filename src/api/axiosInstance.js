import axios from "axios";

const baseURL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const axiosInstance = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach JWT token to every request if present
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("angadi_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Normalize errors + handle expired/invalid tokens globally
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const message =
      error?.response?.data?.message ||
      error?.message ||
      "Something went wrong. Please try again.";

    if (status === 401) {
      // Token missing/invalid/expired — clear local session.
      // We do not force-redirect here so the caller (e.g. a public page)
      // can decide what to do; ProtectedRoute handles redirects.
      localStorage.removeItem("angadi_token");
      localStorage.removeItem("angadi_user");
    }

    return Promise.reject({ status, message, raw: error });
  }
);

export default axiosInstance;
