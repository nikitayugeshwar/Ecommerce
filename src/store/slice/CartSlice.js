import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [], // [{id,name,price,image,qty}]
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      // console.log( "product",product);
      // console.log( "state",state.items);
      // console.log("action", action);
      const existing = state.items.find(i => i.id === product.id);
      if (existing) {
        existing.qty += 1;
      } else {
        state.items.push({ ...product, qty: 1 });
      }
    },
    incrementQty: (state, action) => {
      const item = state.items.find(i => i.id === action.payload);
      if (item) item.qty += 1;
    },
    decrementQty: (state, action) => {
      const item = state.items.find(i => i.id === action.payload);
      if (item && item.qty > 1) item.qty -= 1;
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(i => i.id !== action.payload);
    },
  },
});

export const { addToCart, incrementQty, decrementQty, removeFromCart } =
  cartSlice.actions;
export default cartSlice.reducer;
