import { createSlice } from "@reduxjs/toolkit";

const storedUser = (() => {
  try {
    const raw = localStorage.getItem("angadi_user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
})();

const initialState = {
  user: storedUser,
  token: localStorage.getItem("angadi_token") || null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      const { data, token } = action.payload;
      state.user = data;
      state.token = token;
      localStorage.setItem("angadi_user", JSON.stringify(data));
      localStorage.setItem("angadi_token", token);
    },
    updateStoredUser: (state, action) => {
      state.user = { ...state.user, ...action.payload };
      localStorage.setItem("angadi_user", JSON.stringify(state.user));
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      localStorage.removeItem("angadi_user");
      localStorage.removeItem("angadi_token");
    },
  },
});

export const { setCredentials, updateStoredUser, logout } = authSlice.actions;
export default authSlice.reducer;

export const selectCurrentUser = (state) => state.auth.user;
export const selectIsAuthenticated = (state) => Boolean(state.auth.token);
export const selectIsAdmin = (state) => state.auth.user?.role === "Admin";
