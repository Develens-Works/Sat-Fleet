// src/redux/slices/userSlice.js

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  accessToken: null,
  refreshToken: null,
  lastLogin: null,
  isLoggedIn: false,
  isAuthorized: null,
  requestBeforeLogin: { type: null, sourceAction: null },
};

const userSlice = createSlice({
  name: "userAuth",
  initialState,
  reducers: {
    setTokens: (state, action) => {
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
    },
    setAccessToken: (state, action) => {
      state.accessToken = action.payload;
    },
    setLastLogin: (state, action) => {
      state.lastLogin = action.payload;
    },
    setLoggedIn: (state, action) => {
      state.isLoggedIn = action.payload;
    },
    setIsAuthorized: (state, action) => {
      state.isAuthorized = action.payload;
    },
    clearUser: (state) => {
      state.accessToken = null;
      state.refreshToken = null;
      state.lastLogin = null;
      state.isLoggedIn = false;
      state.isAuthorized = null;
    },
    setRequest: (state, action) => {
      state.requestBeforeLogin = action.payload;
    },
    clearRequest: (state) => {
      state.requestBeforeLogin = { type: null, sourceAction: null };
    },
  },
});

export const {
  setIsAuthorized,
  setAccessToken,
  setLastLogin,
  clearRequest,
  setLoggedIn,
  setRequest,
  setTokens,
  clearUser,
} = userSlice.actions;

export default userSlice.reducer;
