import { createSlice } from "@reduxjs/toolkit";
import {
  registerUser, loginUser, logoutUser, fetchCurrentUser,
  sendVerifyOtp, verifyEmail, sendResetOtp, resetPassword,
} from "./authThunks";

const idle = { status: "idle", error: null }; // idle | loading | succeeded | failed

const initialState = {
  user: null,
  isAuthenticated: false,
  isInitialized: false, // app load par getMe check complete hua ya nahi
  requests: {
    register: { ...idle },
    login: { ...idle },
    logout: { ...idle },
    sendVerifyOtp: { ...idle },
    verifyEmail: { ...idle },
    sendResetOtp: { ...idle },
    resetPassword: { ...idle },
  },
};

// har thunk ke pending/fulfilled/rejected ko generic handle karne ka helper
const thunkMap = {
  register: registerUser,
  login: loginUser,
  logout: logoutUser,
  sendVerifyOtp,
  verifyEmail,
  sendResetOtp,
  resetPassword,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearAuthError: (state, { payload }) => {
      state.requests[payload] = { ...idle }; // e.g. dispatch(clearAuthError("login"))
    },
    sessionExpired: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    },
  },
  extraReducers: (builder) => {
    // ---- generic status handling ----
    Object.entries(thunkMap).forEach(([key, thunk]) => {
      builder
        .addCase(thunk.pending, (state) => {
          state.requests[key] = { status: "loading", error: null };
        })
        .addCase(thunk.fulfilled, (state) => {
          state.requests[key] = { status: "succeeded", error: null };
        })
        .addCase(thunk.rejected, (state, action) => {
          state.requests[key] = {
            status: "failed",
            error: action.payload ?? { message: action.error.message },
          };
        });
    });

    // ---- data-specific handling ----
    builder
      .addCase(loginUser.fulfilled, (state, { payload }) => {
        state.user = payload.user;
        state.isAuthenticated = true;
      })
      .addCase(registerUser.fulfilled, (state, { payload }) => {
        // backend register par auto-login karta hai to:
        state.user = payload.user;
        state.isAuthenticated = true;
      })
      .addCase(verifyEmail.fulfilled, (state) => {
        if (state.user) state.user.isVerified = true;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.isAuthenticated = false;
      })
      .addCase(fetchCurrentUser.fulfilled, (state, { payload }) => {
        state.user = payload.user;
        state.isAuthenticated = true;
        state.isInitialized = true;
      })
      .addCase(fetchCurrentUser.rejected, (state) => {
        state.user = null;
        state.isAuthenticated = false;
        state.isInitialized = true;
      });
  },
});

export const { clearAuthError, sessionExpired } = authSlice.actions;
export default authSlice.reducer;