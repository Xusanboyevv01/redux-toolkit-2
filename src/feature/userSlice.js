import { createSlice } from "@reduxjs/toolkit";

const dataLocal = JSON.parse(localStorage.getItem("users"));

const usersSlice = createSlice({
  name: "users",
  initialState: dataLocal || [],
  reducers: {
    userName: (state, action) => {
      state.push(action.payload);
      localStorage.setItem("users", JSON.stringify(state));
    },
    userDelete: (state, action) => {
      console.log(action.payload);

      const filteredUsers = state.filter((item) => item.name !== action.payload);
      
      localStorage.setItem("users", JSON.stringify(filteredUsers));
      
      return filteredUsers;
    }
  },
});

export const { userName, userDelete } = usersSlice.actions;
export default usersSlice.reducer;