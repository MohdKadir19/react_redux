// itemSlice.js
import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  items: [], // Initial state is an empty array
}
const itemSlice = createSlice({
  name: "items",
  initialState,
  reducers: {
    addItem: (state, action) => {
      state.items.push(action.payload); // Add a new item
    },
    deleteItem: (state, action) => {
      state.items =  state.items.filter((item, index) => index !== action.payload);
    },
    resetItems : (state) => {
      state.items =  []; //reset all items
    }
  },
});

export const { addItem, deleteItem, resetItems } = itemSlice.actions;
export default itemSlice.reducer;
