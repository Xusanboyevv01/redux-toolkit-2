import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./CounterSlice";
import userReducer from "./userSlice";

// localStorage dan o'qish
const loadState = () => {
  try {
    const state = localStorage.getItem("reduxState");

    if (state === null) {
      return undefined;
    }

    return JSON.parse(state);
  } catch (error) {
    return undefined;
  }
};

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    users: userReducer,
  },
  preloadedState: loadState(),
});

// Har safar state o'zgarganda localStorage ga saqlash
store.subscribe(() => {
  localStorage.setItem(
    "reduxState",
    JSON.stringify(store.getState())
  );
});