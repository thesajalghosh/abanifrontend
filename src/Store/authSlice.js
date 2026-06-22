import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  token: "",
  isAdmin: false,
  sideBar: false,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    hydrateAuth: (state) => {
      if (typeof window !== "undefined") {
        try {
          const userData = localStorage.getItem("user");
          const token = localStorage.getItem("token");
          const isAdmin = localStorage.getItem("isAdmin");

          state.user = userData ? JSON.parse(userData) : null;
          state.token = token ? JSON.parse(token) : "";
          state.isAdmin = isAdmin ? JSON.parse(isAdmin) : false;
        } catch (e) {
          console.error("Error hydrating auth store", e);
        }
      }
    },
    loginSuccess: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAdmin = action.payload.isAdmin || false;

      // Save to localStorage
      localStorage.setItem("user", JSON.stringify(state.user));
      localStorage.setItem("token", JSON.stringify(state.token));
      localStorage.setItem("isAdmin", JSON.stringify(state.isAdmin));
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAdmin = false;

      // Clear localStorage
      localStorage.removeItem("user");
      localStorage.removeItem("token");
      localStorage.removeItem("isAdmin");
    },
    setSideBar: (state, { payload }) => {
      state.sideBar = payload;
    },
    setIsAdmin: (state, { payload }) => {
      state.isAdmin = payload;
    },
  },
});

export const { hydrateAuth, loginSuccess, logout, setSideBar, setIsAdmin } = authSlice.actions;

export default authSlice.reducer;
