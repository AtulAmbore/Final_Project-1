import { createSlice } from "@reduxjs/toolkit";
import {
  loginThunk,
  logoutThunk,
  signupThunk,
  verifyThunk,
} from "./authThunks";

const AuthSlice = createSlice({
  name: "auth",
  initialState: {
    loginState: {
      isLogin: false,
      isLoading: false,
      isError: false,
      error: null,
      user: null,
    },
    verifyState: {
      isLoading: false,
    },
    signupState: {
      isSignup: false,
      isLoading: false,
      isError: false,
      error: null,
    },
  },
  reducers: {
    resetLoginState(state) {
      state.loginState.isLogin = false;
      state.loginState.isLoading = false;
      state.loginState.isError = false;
      state.loginState.error = null;
      state.loginState.user = null;
    },
    resetSignupState(state) {
      state.signupState.isLogin = false;
      state.signupState.isLoading = false;
      state.signupState.isError = false;
      state.signupState.error = null;
    },
  },
  extraReducers: (builder) => {
    // login
    builder
      .addCase(loginThunk.pending, (state) => {
        state.loginState.isLoading = true;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.loginState.isLoading = false;
        state.loginState.isLogin = true;
        state.loginState.user = action.payload.user;
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.loginState.isLoading = false;
        state.loginState.isError = true;
        state.loginState.error = action.payload.msg;
      });

    // verify
    builder
      .addCase(verifyThunk.pending, (state) => {
        state.verifyState.isLoading = true;
      })
      .addCase(verifyThunk.fulfilled, (state, action) => {
        state.verifyState.isLoading = false;
        state.loginState.isLogin = true;
        state.loginState.user = action.payload.user;
      })
      .addCase(verifyThunk.rejected, (state, action) => {
        state.verifyState.isLoading = false;
        state.loginState.isError = true;
        state.loginState.error = action.payload.msg;
      });

    // logout
    builder
      .addCase(logoutThunk.pending, (state) => {
        state.loginState.isLoading = true;
      })
      .addCase(logoutThunk.fulfilled, (state, action) => {
        state.loginState.isLoading = false;
        state.loginState.isLogin = false;
        state.loginState.user = null;
      })
      .addCase(logoutThunk.rejected, (state, action) => {
        state.loginState.isLoading = false;
        state.loginState.isError = true;
        state.loginState.error = action.payload.msg;
      });

    // signup
    builder
      .addCase(signupThunk.pending, (state) => {
        state.signupState.isLoading = true;
      })
      .addCase(signupThunk.fulfilled, (state, action) => {
        state.signupState.isLoading = false;
        state.signupState.isSignup = true;
      })
      .addCase(signupThunk.rejected, (state, action) => {
        state.signupState.isLoading = false;
        state.signupState.isError = true;
        state.signupState.error = action.payload.msg;
      });
  },
});

export default AuthSlice.reducer;
export const { resetLoginState, resetSignupState } = AuthSlice.actions;
