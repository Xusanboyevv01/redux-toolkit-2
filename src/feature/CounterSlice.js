import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: 0,
  reducers: {
    pulus: (state) => state + 1,
    minus: (state) => state - 1,
    reset: () => 0,
  },
});

export const { pulus, minus, reset } = counterSlice.actions;
export default counterSlice.reducer;