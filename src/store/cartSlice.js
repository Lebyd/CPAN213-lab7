/**
 * Cart Slice
 * Manages shopping cart state including add/remove/update operations
 */
import { createSlice } from "@reduxjs/toolkit";

// ============================================================================
// INITIAL STATE
// ============================================================================
const initialState = {
  // Each item: { id, title, price, image, quantity }
  items: [],
  totalQuantity: 0,
  totalAmount: 0
};

// ============================================================================
// HELPER
// ============================================================================
const calculateTotals = (items) => {
  return items.reduce(
    (totals, item) => {
      totals.totalQuantity += item.quantity;
      totals.totalAmount += item.price * item.quantity;
      return totals;
    },
    { totalQuantity: 0, totalAmount: 0 }
  );
};

// ============================================================================
// SLICE
// ============================================================================
const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // ADD ITEM TO CART
    addToCart: (state, action) => {
      const newItem = action.payload; // { id, title, price, image }
      const existingItem = state.items.find(
        (item) => item.id === newItem.id
      );

      if (existingItem) {
        existingItem.quantity++;
      } else {
        state.items.push({
          id: newItem.id,
          title: newItem.title,
          price: newItem.price,
          image: newItem.image,
          quantity: 1
        });
      }

      const totals = calculateTotals(state.items);
      state.totalQuantity = totals.totalQuantity;
      state.totalAmount = totals.totalAmount;
    },

    // REMOVE ITEM COMPLETELY
    removeFromCart: (state, action) => {
      const id = action.payload;
      state.items = state.items.filter((item) => item.id !== id);

      const totals = calculateTotals(state.items);
      state.totalQuantity = totals.totalQuantity;
      state.totalAmount = totals.totalAmount;
    },

    // INCREASE QUANTITY
    increaseQuantity: (state, action) => {
      const id = action.payload;
      const item = state.items.find((i) => i.id === id);

      if (item) {
        item.quantity++;
        const totals = calculateTotals(state.items);
        state.totalQuantity = totals.totalQuantity;
        state.totalAmount = totals.totalAmount;
      }
    },

    // DECREASE QUANTITY (remove if goes to 0)
    decreaseQuantity: (state, action) => {
      const id = action.payload;
      const item = state.items.find((i) => i.id === id);

      if (item) {
        if (item.quantity === 1) {
          state.items = state.items.filter((i) => i.id !== id);
        } else {
          item.quantity--;
        }

        const totals = calculateTotals(state.items);
        state.totalQuantity = totals.totalQuantity;
        state.totalAmount = totals.totalAmount;
      }
    },

    // CLEAR ENTIRE CART
    clearCart: (state) => {
      state.items = [];
      state.totalQuantity = 0;
      state.totalAmount = 0;
    }
  }
});

// ============================================================================
// SELECTORS
// ============================================================================
export const selectCartItems = (state) => state.cart.items;
export const selectCartTotalQuantity = (state) => state.cart.totalQuantity;
export const selectCartTotalAmount = (state) => state.cart.totalAmount;
export const selectIsCartEmpty = (state) => state.cart.items.length === 0;
export const selectItemQuantity = (state, productId) => {
  const item = state.cart.items.find((i) => i.id === productId);
  return item ? item.quantity : 0;
};
export const selectIsInCart = (state, productId) =>
  state.cart.items.some((i) => i.id === productId);

// ============================================================================
// EXPORTS
// ============================================================================
export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart
} = cartSlice.actions;

export default cartSlice.reducer;
