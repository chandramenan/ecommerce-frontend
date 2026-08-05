import { createSlice } from "@reduxjs/toolkit";

// NOTE: The backend has no cart endpoints, so the cart lives entirely on the
// client (Redux + localStorage) and is only sent to the server at checkout,
// where it becomes the `products` array in POST /api/orders.

const loadCart = () => {
  try {
    const raw = localStorage.getItem("angadi_cart");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const persist = (items) => localStorage.setItem("angadi_cart", JSON.stringify(items));

const initialState = {
  items: loadCart(), // [{ product: id, name, price, image, stock, quantity }]
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { product, name, price, image, stock, quantity = 1 } = action.payload;
      const existing = state.items.find((i) => i.product === product);
      if (existing) {
        existing.quantity = Math.min(existing.quantity + quantity, stock ?? Infinity);
      } else {
        state.items.push({ product, name, price, image, stock, quantity });
      }
      persist(state.items);
    },
    updateQuantity: (state, action) => {
      const { product, quantity } = action.payload;
      const item = state.items.find((i) => i.product === product);
      if (item) {
        item.quantity = Math.max(1, Math.min(quantity, item.stock ?? Infinity));
      }
      persist(state.items);
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((i) => i.product !== action.payload);
      persist(state.items);
    },
    clearCart: (state) => {
      state.items = [];
      persist(state.items);
    },
  },
});

export const { addToCart, updateQuantity, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;

export const selectCartItems = (state) => state.cart.items;
export const selectCartCount = (state) =>
  state.cart.items.reduce((sum, i) => sum + i.quantity, 0);
export const selectCartTotal = (state) =>
  state.cart.items.reduce((sum, i) => sum + i.quantity * i.price, 0);
