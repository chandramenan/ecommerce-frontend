import axiosInstance from "./axiosInstance";

// GET /api/recommendations/:userId (protect)
export const getRecommendations = (userId) =>
  axiosInstance.get(`/recommendations/${userId}`).then((res) => res.data);
