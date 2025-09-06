// const ADD_TASK = "task/add";
// const DELETE_TASK = "task/delete";
// const initialState = {
//   task: [],
// };
// const taskList = (state = initialState, action) => {
//   switch (action.type) {
//     case ADD_TASK:
//       return { ...state, task: [...state.task, action.payload] };

//     case DELETE_TASK:
//       const updateTask = state.task.filter((item, index) => {
//         return index !== action.payload;
//       });
//       return { ...state, task: updateTask };
//     default:
//       return state;
//   }
// };

import { configureStore } from "@reduxjs/toolkit";
import itemReducer from "./itemSlice";
export const store = configureStore({
  reducer: {
    items: itemReducer,
  },
});
