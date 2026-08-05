import axiosInstance from "./axiosInstance";

// POST /api/auth/register  { name, email, password, role?, phone?, address? }
export const registerUser = (payload) =>
  axiosInstance.post("/auth/register", payload).then((res) => res.data);

// POST /api/auth/login  { email, password }
export const loginUser = (payload) =>
  axiosInstance.post("/auth/login", payload).then((res) => res.data);
