import axiosInstance from "./axiosInstance";

// GET /api/products?keyword&category&minPrice&maxPrice&rating&inStock&sort&page&limit
export const getProducts = (params = {}) =>
  axiosInstance.get("/products", { params }).then((res) => res.data);

// GET /api/products/:id
export const getProductById = (id) =>
  axiosInstance.get(`/products/${id}`).then((res) => res.data);

// POST /api/products (Admin)
export const createProduct = (payload) =>
  axiosInstance.post("/products", payload).then((res) => res.data);

// PUT /api/products/:id (Admin)
export const updateProduct = (id, payload) =>
  axiosInstance.put(`/products/${id}`, payload).then((res) => res.data);

// DELETE /api/products/:id (Admin)
export const deleteProduct = (id) =>
  axiosInstance.delete(`/products/${id}`).then((res) => res.data);
