import axiosInstance from "./axiosInstance";

// POST /api/orders (User/Admin) { products:[{product,quantity}], paymentMethod, shippingAddress }
export const placeOrder = (payload) =>
  axiosInstance.post("/orders", payload).then((res) => res.data);

// GET /api/orders/my-orders (protect)
export const getMyOrders = () =>
  axiosInstance.get("/orders/my-orders").then((res) => res.data);

// GET /api/orders/:id (protect - owner or Admin)
export const getOrderById = (id) =>
  axiosInstance.get(`/orders/${id}`).then((res) => res.data);

// PUT /api/orders/:id/cancel (protect)
export const cancelOrder = (id) =>
  axiosInstance.put(`/orders/${id}/cancel`).then((res) => res.data);

// GET /api/orders?status= (Admin)
export const getAllOrders = (params = {}) =>
  axiosInstance.get("/orders", { params }).then((res) => res.data);

// PUT /api/orders/:id/status (Admin) { orderStatus }
export const updateOrderStatus = (id, orderStatus) =>
  axiosInstance.put(`/orders/${id}/status`, { orderStatus }).then((res) => res.data);
