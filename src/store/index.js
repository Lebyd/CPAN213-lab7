/**
 * Redux Store Configuration
 * Combines all slices and creates the store
 */
import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "./productsSlice";
import cartReducer from "./cartSlice";

// ============================================================================
// STORE CONFIGURATION
// ============================================================================
export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer
  }
});

// If using TypeScript, you could export RootState and AppDispatch here.
