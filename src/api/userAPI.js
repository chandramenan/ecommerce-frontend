import axiosInstance from "./axiosInstance";

// GET /api/users/profile (protect)
export const getMyProfile = () =>
  axiosInstance.get("/users/profile").then((res) => res.data);

// PUT /api/users/profile (protect) { name?, phone?, address?, password? }
export const updateMyProfile = (payload) =>
  axiosInstance.put("/users/profile", payload).then((res) => res.data);

// DELETE /api/users/profile (protect)
export const deleteMyProfile = () =>
  axiosInstance.delete("/users/profile").then((res) => res.data);

// GET /api/users (Admin)
export const getAllUsers = () =>
  axiosInstance.get("/users").then((res) => res.data);

// DELETE /api/users/:id (Admin)
export const deleteUserById = (id) =>
  axiosInstance.delete(`/users/${id}`).then((res) => res.data);

// PUT /api/users/:id/role (Admin) { role }
export const updateUserRole = (id, role) =>
  axiosInstance.put(`/users/${id}/role`, { role }).then((res) => res.data);
