
import { createSlice } from '@reduxjs/toolkit';

const savedUser = JSON.parse(
  localStorage.getItem('glosswebUser')
);

const usersSlice = createSlice({
  name: 'users',

  initialState: {
    registeredUsers: JSON.parse(
      localStorage.getItem('glosswebUsers')
    ) || [],
    currentUser: savedUser || null,
    isAuthenticated: !!savedUser,
  },

  reducers: {
    registerUser: (state, action) => {
      state.registeredUsers.push(action.payload);

      localStorage.setItem(
        'glosswebUsers',
        JSON.stringify(state.registeredUsers)
      );
    },

    loginUser: (state, action) => {
      state.currentUser = action.payload;

      state.isAuthenticated = true;

      localStorage.setItem(
        'glosswebUser',
        JSON.stringify(action.payload)
      );
    },

    logoutUser: (state) => {
      state.currentUser = null;
      state.isAuthenticated = false;

      localStorage.removeItem('glosswebUser');
    },
  },
});

export const {
  registerUser,
  loginUser,
  logoutUser,
} = usersSlice.actions;

export default usersSlice.reducer;
