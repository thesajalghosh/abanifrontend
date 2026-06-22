import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  storeCart: [],
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    hydrateCart: (state) => {
      if (typeof window !== "undefined") {
        try {
          const cart = localStorage.getItem("cart");
          state.storeCart = cart ? JSON.parse(cart) : [];
        } catch (e) {
          console.error("Error hydrating cart store", e);
        }
      }
    },
    setStoreCart: (state, { payload }) => {
      
      state.storeCart = payload;
      let temp = state.storeCart;
      localStorage.setItem("cart", JSON.stringify(temp));
    },
    setRemoveCart: (state, { payload }) => {
      state.storeCart = payload;
      let temp = state.storeCart;
      localStorage.setItem("cart", JSON.stringify(temp));
    },
  },
});

export const { hydrateCart, setStoreCart, setRemoveCart, updateStoreCart } =
  cartSlice.actions;

export default cartSlice.reducer;