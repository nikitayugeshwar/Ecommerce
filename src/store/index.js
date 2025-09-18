import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './slice/CartSlice.js';
export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});
